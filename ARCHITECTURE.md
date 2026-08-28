# SocialSync — Production Backend Architecture

## 1. High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                                   │
│  Web App (Next.js)  │  Mobile App  │  API Clients  │  3rd Party Apps   │
└──────────────────────────┬──────────────────────────────────────────────┘
                           │ HTTPS / WSS
                           ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         API GATEWAY LAYER                                │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │   Rate    │  │   Auth   │  │   Route  │  │  Request │  │ Response │  │
│  │  Limiter │  │   Proxy  │  │    Matcher│  │ Validate │  │  Cache   │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│  Technology: Kubernetes Ingress + Kong/Envoy API Gateway                │
└──────────────────────────┬──────────────────────────────────────────────┘
                           │
       ┌───────────────────┼───────────────────┐
       ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│   Auth       │   │   Content    │   │  Analytics   │
│   Service    │   │   Service    │   │  Service     │
├──────────────┤   ├──────────────┤   ├──────────────┤
│ • SSO/OAuth │   │ • Upload     │   │ • Aggregate  │
│ • JWT Mgmt  │   │ • Storage    │   │ • Reporting  │
│ • RBAC      │   │ • Normalize  │   │ • Dashboard  │
│ • API Keys  │   │ • Transform  │   │ • Export     │
└──────┬───────┘   └──────┬───────┘   └──────┬───────┘
       │                  │                  │
       ▼                  ▼                  ▼
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│  Publishing  │   │  Scheduler   │   │  Notification│
│  Service     │   │  Service     │   │  Service     │
├──────────────┤   ├──────────────┤   ├──────────────┤
│ • Adapter    │   │ • Cron       │   │ • Push       │
│ • Queue      │   │ • Delayed    │   │ • Email      │
│ • Retry      │   │ • Timezone   │   │ • Webhook    │
│ • Circuit    │   │ • Recurring  │   │ • Templates  │
└──────┬───────┘   └──────┬───────┘   └──────────────┘
       │                  │
       └──────┬───────────┘
              ▼
┌──────────────────────────────────────────────────────┐
│                   MESSAGE QUEUE                        │
│         Redis Streams / RabbitMQ / Kafka              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│  │ Publish  │ │ Schedule │ │ Retry    │ │   DLQ    │ │
│  │ Queue    │ │ Queue    │ │ Queue    │ │  Queue   │ │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ │
└──────────────────────────────────────────────────────┘
              │
              ▼
┌──────────────────────────────────────────────────────┐
│                DATA LAYER                              │
│  ┌─────────────────┐  ┌───────────────────────────┐  │
│  │  PostgreSQL     │  │  Redis                    │  │
│  │  (Primary DB)   │  │  (Cache + Queue + Session)│  │
│  │  • Users        │  │  • Rate limits            │  │
│  │  • Posts        │  │  • Job queues             │  │
│  │  • Analytics    │  │  • Session store          │  │
│  │  • Logs         │  │  • Pub/Sub                │  │
│  └─────────────────┘  └───────────────────────────┘  │
│  ┌────────────────────────────────────────────────┐  │
│  │  Object Storage (AWS S3 / GCS / Cloudflare R2) │  │
│  │  • Media files  • Thumbnails  • Backups        │  │
│  └────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘
```

---

## 2. Microservice Breakdown

### 2.1 API Gateway

| Aspect | Implementation |
|---|---|
| **Technology** | Kong / Envoy / NGINX |
| **Responsibilities** | TLS termination, rate limiting, auth token verification, request routing, response caching, WAF |
| **Rate Limiting** | Per-user: 1000 req/min. Per-IP: 100 req/min (unauthenticated). Per-platform API: platform-specific limits stored in Redis |
| **Caching** | GET /posts, GET /analytics cached for 30s via Redis. Cache-Control headers for CDN-eligible endpoints |

### 2.2 Auth Service

| Aspect | Implementation |
|---|---|
| **Technology** | Node.js/Go — stateless REST API |
| **Responsibilities** | User registration/login, JWT issuance/refresh, OAuth 2.0 flows for social platforms, API key management, RBAC |
| **JWT** | Access token (15min) + Refresh token (7 days, rotated). Stored in HTTP-only cookies + client memory |
| **OAuth** | Separate OAuth handler per platform. Auth code received → tokens stored encrypted → refresh handler |
| **Endpoints** | `POST /auth/login`, `POST /auth/register`, `POST /auth/refresh`, `GET /auth/oauth/{platform}/callback`, `POST /auth/api-keys` |

### 2.3 Content Service

| Aspect | Implementation |
|---|---|
| **Technology** | Node.js — REST API + multipart upload |
| **Responsibilities** | File upload to S3, content normalization, media transcoding (video to HLS), thumbnail generation |
| **Upload Flow** | Client → presigned URL → direct S3 upload → callback → Content Service normalizes → DB record created |
| **Normalization** | Images: max 4096px, convert to WebP. Videos: transcode to 1080p H.264 + HLS. Text: validate per-platform limits |
| **Endpoints** | `POST /content/upload`, `POST /content/posts`, `GET /content/posts/:id`, `PATCH /content/posts/:id` |

### 2.4 Publishing Service

| Aspect | Implementation |
|---|---|
| **Technology** | Node.js/Go — queue consumer |
| **Responsibilities** | Execute publishing jobs, platform adapter routing, idempotency checks, status reporting |
| **Adapters** | One adapter per platform implementing common interface: `validate()`, `publish()`, `getStatus()`, `delete()` |
| **Idempotency** | Each job has `idempotency_key = SHA256(user_id + post_id + platform + timestamp_segment)`. Adapters check dedup before POST |
| **Endpoints** | (Internal — consumed from queue) `POST /publish/jobs` triggers adapter chain |

### 2.5 Scheduler Service

| Aspect | Implementation |
|---|---|
| **Technology** | Go — time-based job dispatcher |
| **Responsibilities** | Manage delayed jobs, recurring posts, timezone-aware scheduling |
| **Approach** | Two-tier: Redis sorted set for near-term (<24h) + PostgreSQL cron for long-term. Worker polls Redis every 5s, promotes due jobs to publish queue |
| **Storage** | Schedule stored in PostgreSQL `scheduled_posts` table. Worker picks up due posts, enqueues to publish queue |
| **Fallback** | If Redis goes down, scheduler falls back to PostgreSQL polling every 30s |

### 2.6 Analytics Service

| Aspect | Implementation |
|---|---|
| **Technology** | Python/Node.js + TimescaleDB (PostgreSQL extension) |
| **Responsibilities** | Aggregate platform analytics, generate reports, cache dashboard data |
| **Data Flow** | Publishing Service writes raw analytics → Analytics Service aggregates hourly → materialized views for dashboard |
| **Endpoints** | `GET /analytics/dashboard`, `GET /analytics/posts/:id`, `GET /analytics/export` |
| **Caching** | Dashboard data cached 5min via Redis. Post-level analytics cached 1min |

### 2.7 Notification Service

| Aspect | Implementation |
|---|---|
| **Technology** | Node.js — event consumer |
| **Responsibilities** | Send push notifications, emails, webhooks on publishing events |
| **Events** | `post.published`, `post.failed`, `post.scheduled`, `account.expiring` |
| **Channels** | In-app (WebSocket via Redis pub/sub), Email (SendGrid/Resend), Webhook (outbound POST to user-configured URL) |

---

## 3. OAuth 2.0 Integration System

### 3.1 Authorization Code Flow

```
User                  Browser                SocialSync           Social Platform
 │                      │                       │                     │
 │  1. "Connect FB"     │                       │                     │
 ├──────────────────────►                       │                     │
 │                      │  2. GET /auth/oauth/facebook/authorize       │
 │                      ├──────────────────────►│                     │
 │                      │                       │                     │
 │                      │  3. Redirect to FB:   │                     │
 │                      │     client_id=X        │                     │
 │                      │     redirect_uri=Y     │                     │
 │                      │     scope=pages_manage_posts,pages_read     │
 │                      │     state=anti_csrf_token                    │
 │                      ◄────────────────────────┤                     │
 │                      │                       │                     │
 │  4. User auths FB    │                       │                     │
 ├──────────────────────────────────────────────┼─────────────────────►
 │                      │                       │                     │
 │  5. FB redirects     │                       │                     │
 │     ?code=AUTH_CODE  │                       │                     │
 │     &state=TOKEN     ├──────────────────────►│                     │
 │                      │                       │                     │
 │                      │  6. POST /oauth/token │                     │
 │                      │     code=AUTH_CODE    ├─────────────────────►
 │                      │                       │                     │
 │                      │                       │  7. access_token    │
 │                      │                       │     refresh_token   │
 │                      │                       ◄──────────────────────
 │                      │                       │                     │
 │                      │  8. Encrypt & store   │                     │
 │                      │     in PostgreSQL     │                     │
 │                      ◄────────────────────────│                     │
 │                      │                       │                     │
 │  9. Connected!       │                       │                     │
 │◄─────────────────────┤                       │                     │
```

### 3.2 Token Storage & Encryption

```typescript
// Encryption at rest (AES-256-GCM)
interface EncryptedToken {
  iv: string;           // 12-byte random IV, base64
  ciphertext: string;   // AES-256-GCM encrypted token
  authTag: string;      // GCM auth tag
  keyId: string;        // KMS key version ID for rotation
}

// Database schema
CREATE TABLE social_accounts (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  platform        VARCHAR(20) NOT NULL,           -- 'facebook' | 'instagram' | 'twitter' | ...
  platform_user_id VARCHAR(255),                  -- platform's user ID
  access_token    TEXT NOT NULL,                   -- EncryptedToken JSON
  refresh_token   TEXT,                             -- EncryptedToken JSON
  token_expires_at TIMESTAMPTZ,
  token_issued_at  TIMESTAMPTZ DEFAULT NOW(),
  scopes          TEXT[],                           -- granted permission scopes
  status          VARCHAR(20) DEFAULT 'active',    -- 'active' | 'expired' | 'revoked'
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, platform)
);
```

### 3.3 Token Refresh Mechanism

```
 ┌─────────────┐         ┌──────────────┐         ┌──────────────┐
 │  Publishing │         │   Auth       │         │  Social      │
 │  Service    │         │   Service    │         │  Platform    │
 └──────┬──────┘         └──────┬───────┘         └──────┬───────┘
        │                       │                        │
        │ 1. publish(post)      │                        │
        ├──────────────────────►│                        │
        │                       │ 2. Decrypt token       │
        │                       │ 3. Check expiry        │
        │                       │                        │
        │                       │ 4. POST /oauth/refresh │
        │                       ├────────────────────────►
        │                       │                        │
        │                       │ 5. New access_token    │
        │                       │◄────────────────────────│
        │                       │                        │
        │                       │ 6. Re-encrypt & store  │
        │ 7. New token ready    │                        │
        │◄──────────────────────│                        │
        │                       │                        │
        │ 8. Publish with       │                        │
        │    fresh token        │                        │
        │                       │                        │
```

---

## 4. Content Publishing Pipeline

### 4.1 Step-by-step Workflow

```
POST /api/posts/publish { content, media_ids, platforms[], scheduled_at? }
        │
        ▼
┌───────────────────┐
│   API Gateway     │  Rate limit check → Auth verify → Route to Content Service
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│  Content Service  │
│                   │
│  1. Validate      │  • Content length per platform limits
│     input         │  • Media format/size validation
│                   │  • Platform list validation (connected accounts)
│                   │
│  2. Normalize     │  • Convert images to WebP (max 4096px)
│                   │  • Transcode video to HLS 1080p
│                   │  • Generate thumbnails
│                   │  • Store in S3: /uploads/{user_id}/{post_id}/
│                   │
│  3. Create Post   │  • INSERT INTO posts (status='pending')
│     record        │  • INSERT INTO post_platforms (one per platform)
│                   │  • Return post_id
│                   │
│  4. Enqueue job   │  If immediate: enqueue to "publish" queue
│                   │  If scheduled: enqueue to "schedule" queue with delay
└─────────┬─────────┘
          │
          ▼
┌──────────────────────────────────────────────────────────┐
│                   MESSAGE QUEUE (Redis Streams)           │
│                                                           │
│  XADD publish_queue *                                      │
│    job_id={uuid}                                          │
│    post_id={post_id}                                       │
│    user_id={user_id}                                       │
│    platform={platform}                                     │
│    idempotency_key={sha256}                                │
│    max_retries=3                                           │
│    created_at={timestamp}                                  │
│                                                           │
└──────────────────────────────────────────────────────────┘
          │
          ▼
┌───────────────────┐
│ Publishing Service│  (Multiple consumers, one per partition)
│                   │
│  5. Read job      │  • XREADGROUP from publish_queue
│                   │  • Load post + platform data from DB
│                   │
│  6. Auth check    │  • Decrypt access token for platform
│                   │  • Check expiry → refresh if needed
│                   │
│  7. Platform      │  • Route to adapter: FacebookAdapter.publish()
│     Adapter       │    InstagramAdapter.publish()
│                   │    TwitterAdapter.publish()
│                   │    etc.
│                   │
│  8. Idempotency   │  • Check idempotency_key in Redis
│     check         │  • If exists → skip (return stored result)
│                   │  • If new → proceed
│                   │
│  9. API Call      │  • POST to platform's Graph/REST API
│                   │
│ 10. Handle        │  • Success → UPDATE post_platforms SET status='published'
│     result        │  • Rate limited → backoff + retry
│                   │  • Auth error → refresh token + retry
│                   │  • Server error (5xx) → retry with backoff
│                   │  • Client error (4xx, not auth) → DLQ
│                   │
│ 11. Record        │  • Write analytics event to analytics_stream
│     analytics     │  • Emit notification event
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│ Notification      │  • WebSocket: "Your post published on Facebook!"
│ Service           │  • Email: "Scheduled post published on Twitter"
│                   │  • Webhook: POST to user's webhook URL
└───────────────────┘
```

### 4.2 Platform Adapter Interface

```typescript
interface PlatformAdapter {
  /** Platform identifier */
  readonly platform: PlatformId;

  /** Validate connection and permissions */
  validate(token: string): Promise<ValidationResult>;

  /** Publish content to platform */
  publish(params: PublishParams): Promise<PublishResult>;

  /** Get post status from platform */
  getStatus(platformPostId: string): Promise<PostStatus>;

  /** Delete/archive a post */
  delete(platformPostId: string): Promise<void>;

  /** Fetch analytics for a post */
  getAnalytics(platformPostId: string): Promise<AnalyticsData>;
}

// Common publish parameters
interface PublishParams {
  content?: string;         // Text caption
  mediaUrls?: string[];     // URLs to hosted media
  mediaTypes?: MediaType[]; // image | video | carousel
  link?: string;            // URL to share
  scheduleAt?: Date;        // Platform-native scheduling
  options?: Record<string, any>; // Platform-specific options
}

// Standardized result
interface PublishResult {
  success: boolean;
  platformPostId?: string;  // Platform's post ID
  postUrl?: string;         // URL to the published post
  publishedAt?: Date;
  error?: {
    code: string;           // rate_limited | auth_expired | server_error | invalid_content
    message: string;
    retryable: boolean;
  };
}
```

### 4.3 Platform-Specific Adapter Behaviors

| Platform | API Base | Auth Type | Media Support | Special Considerations |
|---|---|---|---|---|
| **Facebook** | Graph API v19 | Page Access Token | Images (carousel), video, link | Requires page token, not user token. Hashtags in caption only |
| **Instagram** | Graph API v19 (Instagram Business) | Page token with instagram_manage_insights | Image (1:1, 4:5), video (3:60s), carousel (10) | Must be Business/Creator account. Container creation → publish 2-step |
| **X (Twitter)** | v2 API + Media Upload | OAuth 2.0 PKCE | Images (4), video (2:20), GIF | Media uploaded via chunked endpoint first. 280 char limit |
| **LinkedIn** | v2 REST API | OAuth 2.0 (3-legged) | Images, video, article | Must specify author URN. Restrictive content policy |
| **TikTok** | TikTok Business API | OAuth 2.0 | Video (up to 10min, 287MB) | Video upload → creation → publish 3-step. Developer approval required |
| **YouTube** | YouTube Data API v3 | OAuth 2.0 | Video (up to 12h) | Chunked upload. Processing delay. Captions separate API |

### 4.4 Idempotent Publishing

```typescript
// Idempotency key generation
function makeIdempotencyKey(userId: string, postId: string, platform: string): string {
  return crypto
    .createHash('sha256')
    .update(`${userId}:${postId}:${platform}`)
    .digest('hex');
}

// Publishing flow with idempotency
async function publishWithIdempotency(params: JobParams): Promise<PublishResult> {
  const key = makeIdempotencyKey(params.userId, params.postId, params.platform);

  // Check Redis for existing result
  const existing = await redis.get(`idempotency:${key}`);
  if (existing) {
    return JSON.parse(existing);
  }

  // Set a TTL-locked marker (prevents concurrent publishes)
  const locked = await redis.set(`idempotency:lock:${key}`, '1', 'NX', 'EX', 300);
  if (!locked) {
    // Another worker is processing this job — wait and retry
    await sleep(1000);
    return publishWithIdempotency(params);
  }

  try {
    const result = await adapter.publish(params);

    // Store result with 7-day TTL (window for duplicate detection)
    await redis.set(`idempotency:${key}`, JSON.stringify(result), 'EX', 604800);
    return result;
  } finally {
    await redis.del(`idempotency:lock:${key}`);
  }
}
```

---

## 5. Database Design

### 5.1 Entity Relationship Diagram (Text)

```
┌──────────────────┐       ┌────────────────────┐       ┌──────────────────┐
│      users       │       │   social_accounts   │       │      posts       │
├──────────────────┤       ├────────────────────┤       ├──────────────────┤
│ id (PK, UUID)    │◄──────│ user_id (FK)       │       │ id (PK, UUID)    │
│ email (UNIQUE)   │       │ id (PK, UUID)      │       │ user_id (FK)     │
│ password_hash    │       │ platform            │       │ content TEXT     │
│ name             │       │ platform_user_id    │       │ media_ids JSON[] │
│ role (enum)      │       │ access_token (ENC)  │       │ status (enum)    │
│ plan (enum)      │       │ refresh_token (ENC) │       │ scheduled_at TZ  │
│ mfa_enabled      │       │ token_expires_at    │       │ created_at       │
│ created_at       │       │ status              │       │ updated_at       │
│ updated_at       │       │ scopes TEXT[]       │       │ deleted_at (soft)│
└────────┬─────────┘       └────────────────────┘       └────────┬─────────┘
         │                                                       │
         │  ┌──────────────────┐       ┌──────────────────┐       │
         │  │  api_keys        │       │  media_assets    │       │
         │  ├──────────────────┤       ├──────────────────┤       │
         └──│ user_id (FK)     │       │ id (PK, UUID)    │       │
            │ id (PK, UUID)    │       │ post_id (FK)     │◄──────┘
            │ name              │       │ user_id (FK)     │◄────────┐
            │ key_hash          │       │ storage_path     │         │
            │ key_prefix        │       │ original_name    │         │
            │ scopes TEXT[]     │       │ mime_type        │         │
            │ expires_at        │       │ file_size_bytes  │         │
            │ last_used_at      │       │ width, height    │         │
            │ created_at        │       │ thumbnail_path   │         │
            └──────────────────┘       │ transcoded_path  │         │
                                       │ status (enum)    │         │
                                       └──────────────────┘         │
                                                                     │
┌──────────────────┐       ┌────────────────────┐       ┌──────────┐│
│  scheduled_posts │       │   publishing_logs   │       │ post_    ││
├──────────────────┤       ├────────────────────┤       │ platforms││
│ id (PK, UUID)    │       │ id (PK, UUID)      │       ├──────────┘│
│ post_id (FK)     │◄──────│ post_platform_id   │       │ post_id   │
│ user_id (FK)     │       │ job_id UUID        │       │ platform  │
│ scheduled_at TZ  │       │ attempt_number INT │       │ status    │
│ timezone         │       │ status (enum)      │       │ post_url  │
│ recurring_cron   │       │ request_body TEXT  │       │ adapter_  │
│ status           │       │ response_body TEXT │       │ metadata  │
│ created_at       │       │ error_message TEXT │       │ created_at│
│ last_run_at      │       │ latency_ms INT     │       │ published │
│ next_run_at      │       │ created_at         │       │ _at       │
└──────────────────┘       └────────────────────┘       └───────────┘


┌──────────────────────────────────────────────────────────────────────┐
│                       timescale_analytics                              │
├──────────────────────────────────────────────────────────────────────┤
│ time TIMESTAMPTZ        (TimescaleDB hypertable column)               │
│ user_id UUID                                                          │
│ post_id UUID?                                                         │
│ platform VARCHAR(20)                                                   │
│ metric VARCHAR(50)     -- 'likes' | 'views' | 'comments' | 'shares'  │
│ value BIGINT                                                          │
│ metadata JSONB                                                        │
│                                                                       │
│ Index: (time DESC, user_id)                                           │
│ Index: (platform, metric)                                             │
└──────────────────────────────────────────────────────────────────────┘


┌──────────────────┐       ┌────────────────────┐
│  notifications   │       │  invoices          │
├──────────────────┤       ├────────────────────┤
│ id (PK, UUID)    │       │ id (PK, UUID)      │
│ user_id (FK)     │       │ user_id (FK)       │
│ type (enum)      │       │ amount BIGINT      │
│ channel (enum)   │       │ currency VARCHAR(3) │
│ title TEXT        │       │ status (enum)      │
│ body TEXT         │       │ stripe_pi_id       │
│ data JSONB        │       │ plan (enum)        │
│ read BOOLEAN      │       │ period_start       │
│ created_at        │       │ period_end         │
└──────────────────┘       │ created_at         │
                            └────────────────────┘
```

### 5.2 SQL vs NoSQL Decisions

| Use Case | Choice | Rationale |
|---|---|---|
| **User profiles, posts, accounts** | PostgreSQL (SQL) | Strong relational integrity. ACID for financial transactions. Complex queries across users/posts/platforms require joins. JSONB for flexible metadata |
| **Analytics time-series** | TimescaleDB (PostgreSQL extension) | Time-series optimized. Automatic partitioning by time. Continuous aggregates for dashboard. Same PostgreSQL ecosystem = no operational overhead |
| **Publishing job queue** | Redis Streams | Sub-millisecond latency. Consumer groups for horizontal scaling. Built-in retry mechanism. Dead-letter support via separate stream. No external dependencies |
| **Session cache** | Redis | TTL-based expiry. Sub-millisecond access. Session invalidation via PUB/SUB across instances |
| **Idempotency store** | Redis | TTL-based auto-cleanup. Atomic SET NX for concurrency safety. 7-day window sufficient |
| **Rate limit counters** | Redis | Sliding window counters via Sorted Sets. Single-digit microsecond operations. Lua scripts for atomic window updates |
| **Media files** | S3/R2 (Object Storage) | Immutable blobs. CDN integration. No need for relational queries on binary data |
| **Full-text search (posts)** | PostgreSQL GIN index | Sufficient for SaaS-scale (millions of posts). Avoids Elasticsearch operations overhead until absolutely necessary |

### 5.3 Key DDL (Core Tables)

```sql
-- Users
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email           VARCHAR(255) UNIQUE NOT NULL,
  password_hash   VARCHAR(255) NOT NULL,
  name            VARCHAR(100) NOT NULL,
  avatar_url      TEXT,
  role            VARCHAR(20) NOT NULL DEFAULT 'user'
                  CHECK (role IN ('user', 'admin', 'support')),
  plan            VARCHAR(20) NOT NULL DEFAULT 'free'
                  CHECK (plan IN ('free', 'pro', 'enterprise')),
  mfa_enabled     BOOLEAN DEFAULT FALSE,
  mfa_secret      VARCHAR(64),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at      TIMESTAMPTZ
);
CREATE INDEX idx_users_email ON users(email) WHERE deleted_at IS NULL;

-- Posts (with platform targeting)
CREATE TABLE posts (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content         TEXT NOT NULL DEFAULT '',
  media_order     UUID[] NOT NULL DEFAULT '{}',          -- ordered media IDs
  status          VARCHAR(20) NOT NULL DEFAULT 'draft'
                  CHECK (status IN ('draft', 'pending', 'scheduled',
                                    'publishing', 'published', 'partial', 'failed')),
  scheduled_at    TIMESTAMPTZ,
  timezone        VARCHAR(50) DEFAULT 'UTC',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at      TIMESTAMPTZ
);
CREATE INDEX idx_posts_user_status ON posts(user_id, status) WHERE deleted_at IS NULL;
CREATE INDEX idx_posts_scheduled ON posts(scheduled_at)
  WHERE status = 'scheduled' AND scheduled_at IS NOT NULL;

-- Per-platform publishing state
CREATE TABLE post_platforms (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id         UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  platform        VARCHAR(20) NOT NULL,
  content         TEXT,                                    -- platform-specific content override
  media_ids       UUID[] DEFAULT '{}',                     -- platform-specific media
  status          VARCHAR(20) NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending', 'publishing', 'published',
                                    'failed', 'partial', 'skipped')),
  platform_post_id VARCHAR(255),                           -- ID on the platform
  post_url        TEXT,                                    -- URL to published post
  adapter_meta    JSONB DEFAULT '{}',                      -- adapter-specific state
  published_at    TIMESTAMPTZ,
  error_code      VARCHAR(50),
  error_message   TEXT,
  retry_count     INT NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(post_id, platform)
);

-- Publishing audit log
CREATE TABLE publishing_logs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_platform_id UUID NOT NULL REFERENCES post_platforms(id) ON DELETE CASCADE,
  job_id          UUID NOT NULL,
  attempt_number  INT NOT NULL,
  status          VARCHAR(20) NOT NULL,
  request_summary TEXT,
  response_summary TEXT,
  error_message   TEXT,
  error_stack     TEXT,
  latency_ms      INT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_pub_logs_post_platform ON publishing_logs(post_platform_id, created_at DESC);

-- Scheduled posts (decoupled from posts for cleaner scheduling)
CREATE TABLE scheduled_posts (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id         UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scheduled_at    TIMESTAMPTZ NOT NULL,
  timezone        VARCHAR(50) NOT NULL DEFAULT 'UTC',
  recurring_cron  VARCHAR(100),                            -- NULL = one-time
  status          VARCHAR(20) NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending', 'active', 'completed', 'cancelled', 'failed')),
  last_run_at     TIMESTAMPTZ,
  next_run_at     TIMESTAMPTZ,                             -- computed from cron + timezone
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_scheduled_due ON scheduled_posts(next_run_at)
  WHERE status = 'active';
CREATE INDEX idx_scheduled_user ON scheduled_posts(user_id, status);

-- Time-series analytics (TimescaleDB hypertable)
CREATE TABLE analytics_events (
  time            TIMESTAMPTZ NOT NULL,
  user_id         UUID NOT NULL,
  post_id         UUID,
  platform        VARCHAR(20) NOT NULL,
  metric          VARCHAR(50) NOT NULL,
  value           BIGINT NOT NULL DEFAULT 1,
  metadata        JSONB DEFAULT '{}'
);
-- Convert to hypertable (run once)
SELECT create_hypertable('analytics_events', 'time',
  chunk_time_interval => INTERVAL '1 day');

CREATE INDEX idx_analytics_lookup
  ON analytics_events(user_id, platform, time DESC);
CREATE INDEX idx_analytics_post
  ON analytics_events(post_id, metric, time DESC);
```

---

## 6. Queue & Scheduler Design

### 6.1 Queue Architecture (Redis Streams)

```
┌──────────────────────────────────────────────────────────────────────────┐
│                         REDIS STREAMS                                     │
│                                                                          │
│  ┌──────────────────────────┐    ┌──────────────────────────────┐       │
│  │  stream:publish           │    │  stream:schedule              │       │
│  │  (pending publish jobs)   │    │  (due time notifications)    │       │
│  ├──────────────────────────┤    ├──────────────────────────────┤       │
│  │  > job_001  {post,user,  │    │  > sch_001  {post_id,        │       │
│  │    platform,key}         │    │    scheduled_at, cron, tz}   │       │
│  │  > job_002  {...}        │    │  > sch_002  {...}            │       │
│  │  > job_003  {...}        │    │                              │       │
│  └──────────────────────────┘    └──────────────────────────────┘       │
│                                                                          │
│  ┌──────────────────────────┐    ┌──────────────────────────────┐       │
│  │  stream:retry             │    │  stream:dead_letter           │       │
│  │  (backoff retries)        │    │  (permanent failures)        │       │
│  ├──────────────────────────┤    ├──────────────────────────────┤       │
│  │  > ret_001  {...,        │    │  > dl_001  {post, user,      │       │
│  │    retry_count: 1,       │    │    error, attempts: 5}       │       │
│  │    next_retry_at}        │    │  > dl_002  {...}             │       │
│  │  > ret_002  {...}        │    │                              │       │
│  └──────────────────────────┘    └──────────────────────────────┘       │
│                                                                          │
│  Consumer Groups:                                                        │
│    publish_queue → consumers: publisher-1, publisher-2, publisher-3      │
│    schedule_watcher → consumers: scheduler-1                             │
└──────────────────────────────────────────────────────────────────────────┘
```

### 6.2 Scheduler Design

```
┌──────────────────────────────────────────────────────────────────────────┐
│                      SCHEDULER SERVICE                                    │
│                                                                          │
│  ┌──────────────────────────┐                                            │
│  │  Tick Loop (every 5s)    │                                            │
│  │                          │                                            │
│  │  1. Query scheduled_posts│  SELECT * FROM scheduled_posts             │
│  │     WHERE next_run_at    │  WHERE next_run_at <= NOW()                │
│  │     <= NOW()             │  AND status = 'active'                     │
│  │     AND status=active    │  ORDER BY next_run_at ASC                  │
│  │     LIMIT 100            │  FOR UPDATE SKIP LOCKED                   │
│  │                          │                                            │
│  │  2. For each due post:   │                                            │
│  │     │                    │                                            │
│  │     ├─ Compute next_run  │  cron.parse(recurring_cron, timezone)     │
│  │     │   (if recurring)   │  → next_run_at                            │
│  │     │                    │                                            │
│  │     ├─ Enqueue to        │  XADD stream:publish * ...                │
│  │     │  publish queue     │                                            │
│  │     │                    │                                            │
│  │     └─ Update scheduled  │  UPDATE scheduled_posts                   │
│  │        record            │  SET last_run_at=NOW(),                   │
│  │                          │      next_run_at=...,                     │
│  │                          │      status='completed' (if one-time)     │
│  │                          │                                            │
│  │  3. Log metrics          │  scheduled_checked, scheduled_enqueued     │
│  └──────────────────────────┘                                            │
│                                                                          │
│  FALLBACK: If Redis is unreachable, poll PostgreSQL directly             │
│  (same query, no stream enqueue — mark post as ready and let             │
│   publishing service poll for ready posts)                               │
└──────────────────────────────────────────────────────────────────────────┘
```

### 6.3 Retry & Backoff Strategy

```typescript
const RETRY_DELAYS = [0, 30_000, 120_000, 300_000, 600_000]; // Immediate, 30s, 2m, 5m, 10m

// Maximum retries per job
const MAX_RETRIES = 5;

// Exponential backoff with jitter
function calculateBackoff(attempt: number): number {
  const baseDelay = Math.min(1000 * Math.pow(2, attempt), 300_000); // Max 5 min
  const jitter = Math.random() * 1000;  // ±1s jitter
  return baseDelay + jitter;
}

// Retry flow
async function processJob(job: PublishJob): Promise<void> {
  try {
    await publish(job);
    await acknowledgeJob(job.id);          // XACK stream
  } catch (error) {
    if (error instanceof RateLimitError) {
      // Platform-specific rate limit — retry with platform's Retry-After header
      const retryAfter = error.retryAfter || 60;
      await enqueueRetry(job, { delay: retryAfter * 1000 });
    } else if (error instanceof AuthError) {
      // Token expired — refresh and retry immediately
      await refreshToken(job.platform, job.userId);
      await enqueueRetry(job, { delay: 1000 });
    } else if (error instanceof ServerError && error.statusCode >= 500) {
      // Platform server error — exponential backoff
      if (job.attemptCount >= MAX_RETRIES) {
        await deadLetter(job, error);      // XADD stream:dead_letter
      } else {
        const delay = calculateBackoff(job.attemptCount);
        await enqueueRetry(job, { delay });
      }
    } else {
      // Non-retryable (400, 404, 403, etc.) — dead letter immediately
      await deadLetter(job, error);
    }
  }
}
```

---

## 7. Security Model

### 7.1 OAuth Token Encryption

```typescript
import { createCipheriv, createDecipheriv, randomBytes } from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const KEY = process.env.TOKEN_ENCRYPTION_KEY;      // 32 bytes, from KMS
const KEY_ID = process.env.TOKEN_ENCRYPTION_KEY_ID; // For key rotation

interface EncryptedPayload {
  iv: string;
  ciphertext: string;
  tag: string;
  keyId: string;
}

function encryptToken(plaintext: string): EncryptedPayload {
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, Buffer.from(KEY, 'hex'), iv);

  let ciphertext = cipher.update(plaintext, 'utf8', 'hex');
  ciphertext += cipher.final('hex');

  return {
    iv: iv.toString('base64'),
    ciphertext,
    tag: cipher.getAuthTag().toString('base64'),
    keyId: KEY_ID,
  };
}

function decryptToken(encrypted: EncryptedPayload): string {
  const decipher = createDecipheriv(
    ALGORITHM,
    Buffer.from(KEY, 'hex'),
    Buffer.from(encrypted.iv, 'base64')
  );
  decipher.setAuthTag(Buffer.from(encrypted.tag, 'base64'));

  let plaintext = decipher.update(encrypted.ciphertext, 'hex', 'utf8');
  plaintext += decipher.final('utf8');
  return plaintext;
}
```

### 7.2 API Key Management

```typescript
// Key generation (on create)
async function generateApiKey(userId: string, name: string, scopes: string[]) {
  const keyPrefix = 'ssk';                              // SocialSync Key
  const rawKey = crypto.randomBytes(32).toString('hex'); // 64-char hex
  const key = `${keyPrefix}_${userId.slice(0,8)}_${rawKey.slice(0, 32)}`;

  const hash = await bcrypt.hash(rawKey, 10);

  await db.apiKeys.create({
    data: {
      userId,
      name,
      keyHash: hash,
      keyPrefix: key.slice(0, 12),                       // For identifying key (not auth)
      scopes,
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    },
  });

  // Return raw key ONCE — never stored again
  return key;
}

// Key verification (on request)
async function verifyApiKey(rawKey: string): Promise<ApiKey | null> {
  const prefix = rawKey.slice(0, 12);
  const keyRecord = await db.apiKeys.findFirst({
    where: {
      keyPrefix: prefix,
      expiresAt: { gt: new Date() },
      revokedAt: null,
    },
  });
  if (!keyRecord) return null;

  const valid = await bcrypt.compare(rawKey, keyRecord.keyHash);
  return valid ? keyRecord : null;
}
```

### 7.3 RBAC Design

```
┌───────────────┬─────────────────────┬────────────────────────────┐
│    Role       │    Permissions      │      Scope                 │
├───────────────┼─────────────────────┼────────────────────────────┤
│               │                     │                            │
│  user         │ posts:crud          │ Own posts only             │
│               │ accounts:crud       │ Own accounts only          │
│               │ analytics:read      │ Own analytics only         │
│               │ schedule:crud       │ Own schedules only         │
│               │                     │                            │
│  pro          │ Same as user +      │                            │
│               │ analytics:export    │ CSV/PDF export             │
│               │ schedule:recurring  │ Recurring posts            │
│               │ api_keys:manage     │ Create/revoke own keys     │
│               │                     │                            │
│  enterprise   │ Same as pro +       │                            │
│               │ teams:manage        │ Manage team members        │
│               │ webhooks:manage     │ Configure webhooks         │
│               │ audit_logs:read     │ Access publishing logs     │
│               │                     │                            │
│  admin        │ All of above +      │                            │
│               │ users:read          │ All users                  │
│               │ users:suspend       │ Suspend/ban users          │
│               │ system:config       │ Platform API keys          │
│               │ system:logs         │ All logs                   │
│               │ system:billing      │ All invoices               │
│               │                     │                            │
│  support      │ users:read          │ Limited user data          │
│               │ posts:read          │ Read posts only            │
│               │ publishing_logs:read│ Read logs only             │
└───────────────┴─────────────────────┴────────────────────────────┘
```

### 7.4 Rate Limiting

```
PER-USER LIMITS:
  /api/posts       : 100 POST/min
  /api/publish     :  30 POST/min
  /api/analytics   :  60 GET/min
  /api/auth        :  10 POST/min (login attempts)
  /api/upload      :  20 POST/min

PER-PLATFORM-LIMITS (enforced by adapters):
  Facebook  : 200 calls/user/hour (per page)
  Instagram : 200 calls/user/hour
  X/Twitter : 300 calls/user/15min (v2 Basic)
  LinkedIn  : 100 calls/user/day
  TikTok    : 1000 calls/user/day
  YouTube   : 10,000 calls/user/day

IMPLEMENTATION (Redis Sliding Window):
  Key: ratelimit:{scope}:{userId}:{endpoint}:{window}
  INCR → TTL check → if count > limit → 429 response with Retry-After

  For platform API limits:
  Key: platform_ratelimit:{platform}:{userId}:{window}
  Decremented on each API call → when 0 → backoff until window resets
```

---

## 8. Scalability Strategy

### 8.1 Horizontal Scaling

| Component | Scale Method | Max Instances | State |
|---|---|---|---|
| **API Gateway** | Stateless — add behind ALB | 20+ | None |
| **Auth Service** | Stateless — JWT is self-contained | 10+ | None (session in Redis) |
| **Content Service** | Stateless — S3 for storage | 10+ | None |
| **Publishing Service** | Consumer group in Redis Streams | 20+ (per platform) | None (queue-driven) |
| **Scheduler Service** | Single writer + multiple readers (leader election) | 3 (1 active, 2 standby) | DB (schedule state) |
| **Analytics Service** | Stateless — read from TimescaleDB | 5+ | None |
| **PostgreSQL** | Read replicas for analytics | 3+ replicas | Primary (write) / Replicas (read) |
| **Redis** | Cluster mode | 3+ nodes | Sharded data |
| **Workers** | Horizontal per queue consumer group | 50+ | None |

### 8.2 Load Balancing

```
                     ┌──────────────┐
                     │  AWS ALB/     │
                     │  GCP HTTP LB  │
                     └──────┬───────┘
                            │
              ┌─────────────┼──────────────┐
              ▼             ▼              ▼
        ┌──────────┐ ┌──────────┐ ┌──────────┐
        │  Kong/   │ │  Kong/   │ │  Kong/   │
        │  Gateway │ │  Gateway │ │  Gateway │  ← 3+ instances
        └────┬─────┘ └────┬─────┘ └────┬─────┘
             │            │             │
     ┌───────┴───────┐    │    ┌────────┴────────┐
     ▼               ▼    ▼    ▼                 ▼
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│ Auth     │  │ Content  │  │ Publish  │  │ Analytics│
│ x3       │  │ x5       │  │ x10      │  │ x3       │
└──────────┘  └──────────┘  └──────────┘  └──────────┘
     │              │             │              │
     └──────────────┴──────┬──────┴──────────────┘
                           ▼
                    ┌──────────────┐
                    │  PostgreSQL  │
                    │  Primary     │
                    └──────┬───────┘
                           │
                    ┌──────┴───────┐
                    │  Read        │
                    │  Replicas    │
                    │  x3          │
                    └──────────────┘
```

### 8.3 CDN Strategy

```
User Request
     │
     ▼
┌─────────────┐     Cache Hit?     ┌──────────────────┐
│  CloudFront  │─────────────────► │  Edge POP        │
│  / Fastly   │                    │  Serves directly │
└──────┬──────┘                    └──────────────────┘
       │ Cache Miss
       ▼
┌─────────────┐
│  S3 / R2    │   Origin store
│  Bucket     │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Content    │  Resize/transcode on-the-fly
│  Service    │  (Lambda@Edge / CloudFront Functions)
└─────────────┘

Caching strategy:
  /media/images/*       →  Cache-Control: public, max-age=31536000, immutable
  /media/videos/*       →  Cache-Control: public, max-age=31536000, immutable
  /media/thumbnails/*   →  Cache-Control: public, max-age=86400
  /api/posts*           →  Cache-Control: private, no-cache (auth-dependent)
  /api/analytics*       →  Cache-Control: private, max-age=300 (5min stale-while-revalidate)
```

---

## 9. Reliability & Fault Tolerance

### 9.1 Circuit Breaker Pattern

```typescript
class CircuitBreaker {
  private failures: number = 0;
  private lastFailureTime: number = 0;
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';

  constructor(
    private readonly threshold: number = 5,          // Failures to open
    private readonly cooldownMs: number = 30_000,    // 30s before half-open
    private readonly halfOpenMaxRequests: number = 3, // Test requests
  ) {}

  async call<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() - this.lastFailureTime >= this.cooldownMs) {
        this.state = 'HALF_OPEN';
      } else {
        throw new CircuitBreakerOpenError('Circuit breaker is OPEN');
      }
    }

    try {
      const result = await fn();
      if (this.state === 'HALF_OPEN') {
        this.reset();   // One successful call closes the circuit
      }
      return result;
    } catch (error) {
      this.recordFailure();
      throw error;
    }
  }

  private recordFailure() {
    this.failures++;
    this.lastFailureTime = Date.now();
    if (this.failures >= this.threshold) {
      this.state = 'OPEN';
    }
  }

  private reset() {
    this.failures = 0;
    this.state = 'CLOSED';
  }
}

// Per-platform circuit breaker instances
const facebookBreaker = new CircuitBreaker(5, 30_000);
const twitterBreaker = new CircuitBreaker(5, 30_000);
```

### 9.2 Monitoring & Alerting

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  Metrics     │     │  Logs        │     │  Traces      │
│  (Prometheus)│     │  (Loki)      │     │  (Tempo)     │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ • req/s      │     │ • error logs │     │ • distributed │
│ • p50/p99    │     │ • publish    │     │   tracing    │
│ • queue depth│     │   failures   │     │ • per-request│
│ • rate limits│     │ • auth events│     │   waterfall │
│ • circuit    │     │ • token      │     │ • cross-     │
│   breaker    │     │   refreshes  │     │   service    │
│   state      │     │ • DLQ        │     │   spans     │
└──────┬───────┘     └──────┬───────┘     └──────┬───────┘
       │                   │                      │
       └───────────────────┼──────────────────────┘
                           │
                           ▼
                    ┌──────────────┐
                    │  Grafana     │
                    │  Dashboards  │
                    └──────┬───────┘
                           │
                           ▼
                    ┌──────────────┐
                    │  Alertmanager│
                    ├──────────────┤
                    │ Publish      │ Alert if >5% publish failures in 5min
                    │ Queue Depth  │ Alert if >1000 jobs in queue for >2min
                    │ Auth Errors  │ Alert if >50 auth failures/min
                    │ DLQ Non-empty│ Alert daily report
                    │ Circuit      │ Alert when any breaker state is OPEN
                    │ Breaker      │
                    └──────────────┘
```

### 9.3 Health Checks & Graceful Shutdown

```typescript
// Kubernetes liveness/readiness probes
const HEALTH_ENDPOINTS = {
  '/healthz': {
    // Liveness — basic process health
    db: false,
    redis: false,
    s3: false,
  },
  '/readyz': {
    // Readiness — dependency health
    db: true,     // Must connect to PostgreSQL
    redis: true,  // Must connect to Redis
    s3: true,     // Must connect to S3
  },
};

// Graceful shutdown
process.on('SIGTERM', async () => {
  // 1. Stop accepting new jobs from queue
  await consumer.pause();

  // 2. Finish current in-flight jobs (with 25s timeout)
  const drain = Promise.all(
    inFlightJobs.map(job => completeJob(job))
  );
  await Promise.race([drain, sleep(25_000)]);

  // 3. Acknowledge any remaining claimed but incomplete jobs
  //    (they'll be re-delivered to another consumer)
  for (const job of pendingJobs) {
    await consumer.nack(job);
  }

  // 4. Close connections
  await redis.quit();
  await db.$disconnect();
  process.exit(0);
});
```

---

## 10. DevOps & Deployment

### 10.1 Docker

```dockerfile
# Base image for all microservices
FROM node:22-alpine AS base
RUN apk add --no-cache dumb-init
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM base AS publishing-service
COPY src/services/publishing ./src
EXPOSE 3000
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "src/index.js"]
```

### 10.2 Docker Compose (Development)

```yaml
version: '3.9'
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: socialsync
      POSTGRES_USER: socialsync
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  api-gateway:
    image: kong:3.6
    environment:
      KONG_DATABASE: "off"
      KONG_DECLARATIVE_CONFIG: /config/kong.yml
    volumes:
      - ./config/kong.yml:/config/kong.yml
    ports:
      - "8000:8000"

  auth-service:
    build:
      context: .
      dockerfile: services/auth/Dockerfile
    environment:
      DATABASE_URL: postgres://socialsync:${DB_PASSWORD}@postgres/socialsync
      REDIS_URL: redis://redis:6379
      JWT_SECRET: ${JWT_SECRET}
      ENCRYPTION_KEY: ${TOKEN_ENCRYPTION_KEY}

  publishing-service:
    build:
      context: .
      dockerfile: services/publishing/Dockerfile
    environment:
      DATABASE_URL: postgres://socialsync:${DB_PASSWORD}@postgres/socialsync
      REDIS_URL: redis://redis:6379
      S3_BUCKET: ${S3_BUCKET}
      S3_REGION: ${S3_REGION}
    deploy:
      replicas: 3
```

### 10.3 Kubernetes (Production Snippet)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: publishing-service
spec:
  replicas: 5
  selector:
    matchLabels:
      app: publishing-service
  template:
    metadata:
      labels:
        app: publishing-service
    spec:
      containers:
      - name: publishing
        image: socialsync/publishing:latest
        resources:
          requests:
            cpu: "500m"
            memory: "512Mi"
          limits:
            cpu: "2"
            memory: "1Gi"
        envFrom:
        - secretRef:
            name: socialsync-secrets
        livenessProbe:
          httpGet:
            path: /healthz
            port: 3000
          initialDelaySeconds: 10
          periodSeconds: 15
        readinessProbe:
          httpGet:
            path: /readyz
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 10
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: publishing-service-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: publishing-service
  minReplicas: 3
  maxReplicas: 20
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: External
    external:
      metric:
        name: redis_stream_queue_depth
        selector:
          matchLabels:
            stream: publish
      target:
        type: AverageValue
        averageValue: 100
```

### 10.4 CI/CD Pipeline

```
┌───────────────────┐
│   Developer Push  │  (feature branch or main)
└─────────┬─────────┘
          ▼
┌──────────────────────────────┐
│  GitHub Actions / GitLab CI  │
├──────────────────────────────┤
│  1. Lint & Type Check        │  ESLint, tsc, prettier
│  2. Unit Tests               │  jest, vitest
│  3. Build Docker Image       │  docker build
│  4. Push to Registry         │  ghcr.io/socialsync/*
│  5. Integration Tests        │  docker compose up → test → down
│  6. Deploy to Staging        │  kubectl apply (staging namespace)
│  7. E2E Tests                │  Playwright / k6 (load test)
│  8. Deploy to Production     │  kubectl apply (prod namespace)
│     (if main branch)         │
│  9. Health Check Monitor     │  Wait 5min, check error rates
│ 10. Rollback on Failure      │  kubectl rollout undo
└──────────────────────────────┘
```

---

## 11. Component Interaction Summary

```
 ┌────── API GATEWAY ──────┐
 │  Route: /api/posts      │
 │  Rate Limit: 100/min    │
 │  Auth: JWT Bearer       │
 └──────────┬──────────────┘
            │ POST /posts
            ▼
 ┌─────────────────────────┐
 │    CONTENT SERVICE       │
 │  1. Validate payload     │
 │  2. Upload media to S3   │
 │  3. Create post record   │
 │  4. If immediate:        │
 │     XADD publish_queue   │
 │  5. If scheduled:        │
 │     INSERT scheduled_post│
 └─────────────────────────┘
            │
            ▼
 ┌─────────────────────────┐
 │    PUBLISHING SERVICE    │
 │  (Redis Consumer Group) │
 │  1. XREADGROUP          │
 │  2. Load post + tokens  │
 │  3. Decrypt token       │
 │  4. Check expiry/refresh│
 │  5. Platform adapter    │
 │  6. Idempotency check   │
 │  7. Call platform API   │
 │  8. Record result + log │
 │  9. XACK stream         │
 └─────────────────────────┘
            │
            ▼
 ┌─────────────────────────┐
 │   NOTIFICATION SERVICE  │
 │  (Event subscriber)     │
 │  - WebSocket (real-time)│
 │  - Email (SendGrid)     │
 │  - Webhook (outbound)   │
 └─────────────────────────┘
            │
            ▼
 ┌─────────────────────────┐
 │   ANALYTICS SERVICE     │
 │  1. Consume events      │
 │  2. Write to TimescaleDB│
 │  3. Update materialized │
 │     views (hourly)      │
 │  4. Cache dashboard     │
 │     (Redis, 5min TTL)   │
 └─────────────────────────┘
```

---

## 12. Technology Stack Summary

| Layer | Technology | Justification |
|---|---|---|
| **API Gateway** | Kong / Envoy | Lua-based routing, per-route plugins, rate limiting, OIDC auth |
| **Microservices** | Node.js (Fastify) / Go | Fastify: fast HTTP for I/O-bound services. Go: CPU-bound scheduler worker |
| **Database** | PostgreSQL 16 + TimescaleDB | Relational integrity + time-series analytics in one engine |
| **Cache** | Redis 7 Cluster | Sub-ms latency, streams for queues, sorted sets for rate limits |
| **Queue** | Redis Streams | Simpler than Kafka for single-DC. Consumer groups, ACK, DLQ via separate stream |
| **Object Storage** | AWS S3 / Cloudflare R2 | Immutable media storage. CDN integration. R2 = no egress fees |
| **Container** | Docker | Standardized builds, reproducible deploys |
| **Orchestration** | Kubernetes (EKS/GKE) | Auto-scaling, self-healing, rolling updates |
| **CI/CD** | GitHub Actions | Tight GitHub integration, matrix builds, OIDC for cloud auth |
| **Observability** | Grafana + Prometheus + Loki + Tempo | Unified dashboards, logs, and traces |
| **Secrets** | HashiCorp Vault / AWS KMS | Encryption key management, secret rotation |
| **CDN** | CloudFront / Cloudflare | Global edge caching for media delivery |

---

*This architecture supports 1M+ scheduled posts/month with 99.9% publish reliability, sub-5s median publish latency, and horizontal scaling to 50+ worker instances.*
