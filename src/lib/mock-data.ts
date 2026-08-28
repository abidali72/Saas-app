// PostOnce - Mock Data Layer
// No real API connections - all simulated for frontend MVP

export type PostOncePlatformId =
    | "instagram"
    | "tiktok"
    | "youtube"
    | "facebook"
    | "threads";

export interface PlatformConfig {
    id: PostOncePlatformId;
    name: string;
    color: string;
    gradient: string;
    charLimit: number;
    maxVideoSizeMB: number;
    description: string;
}

export interface MockAccount {
    id: string;
    platform: PostOncePlatformId;
    username: string;
    displayName: string;
    avatarColor: string;
    avatarInitials: string;
    followers: number;
    connected: boolean;
    isBusiness: boolean;
}

export type JobStatus =
    | "queued"
    | "uploading"
    | "processing"
    | "published"
    | "failed";

export interface PlatformJob {
    id: string;
    platform: PostOncePlatformId;
    accountId: string;
    accountUsername: string;
    status: JobStatus;
    progress: number;
    stage: string;
    errorMessage?: string;
    startedAt?: number;
    completedAt?: number;
    postUrl?: string;
}

export interface VideoMetadata {
    duration: number; // seconds
    size: number; // bytes
    width: number;
    height: number;
    fps: number;
    thumbnailTimecodes: number[];
}

export const POSTONCE_PLATFORMS: PlatformConfig[] = [
    {
        id: "instagram",
        name: "Instagram Reels",
        color: "#E4405F",
        gradient: "from-purple-500 via-pink-500 to-orange-400",
        charLimit: 2200,
        maxVideoSizeMB: 100,
        description: "Instagram Business account",
    },
    {
        id: "tiktok",
        name: "TikTok",
        color: "#000000",
        gradient: "from-cyan-400 via-zinc-800 to-zinc-900",
        charLimit: 150,
        maxVideoSizeMB: 287,
        description: "TikTok Content Posting API",
    },
    {
        id: "youtube",
        name: "YouTube Shorts",
        color: "#FF0000",
        gradient: "from-red-500 to-red-700",
        charLimit: 5000,
        maxVideoSizeMB: 256,
        description: "YouTube Data API v3",
    },
    {
        id: "facebook",
        name: "Facebook Reels",
        color: "#1877F2",
        gradient: "from-blue-500 to-blue-700",
        charLimit: 63206,
        maxVideoSizeMB: 1024,
        description: "Facebook Graph API",
    },
    {
        id: "threads",
        name: "Threads",
        color: "#000000",
        gradient: "from-zinc-700 to-zinc-900",
        charLimit: 500,
        maxVideoSizeMB: 100,
        description: "Threads API",
    },
];

// Mock connected accounts - multi-account support
export const MOCK_ACCOUNTS: MockAccount[] = [
    {
        id: "acc-ig-1",
        platform: "instagram",
        username: "@creator.journey",
        displayName: "Creator Journey",
        avatarColor: "from-purple-500 to-pink-500",
        avatarInitials: "CJ",
        followers: 24500,
        connected: true,
        isBusiness: true,
    },
    {
        id: "acc-ig-2",
        platform: "instagram",
        username: "@second.brand",
        displayName: "Second Brand",
        avatarColor: "from-violet-500 to-indigo-500",
        avatarInitials: "SB",
        followers: 8200,
        connected: true,
        isBusiness: true,
    },
    {
        id: "acc-ig-3",
        platform: "instagram",
        username: "@personal.vibes",
        displayName: "Personal Vibes",
        avatarColor: "from-fuchsia-500 to-purple-500",
        avatarInitials: "PV",
        followers: 1200,
        connected: true,
        isBusiness: true,
    },
    {
        id: "acc-tt-1",
        platform: "tiktok",
        username: "@viralcreator",
        displayName: "Viral Creator",
        avatarColor: "from-cyan-400 to-zinc-800",
        avatarInitials: "VC",
        followers: 89000,
        connected: true,
        isBusiness: false,
    },
    {
        id: "acc-tt-2",
        platform: "tiktok",
        username: "@brand.tiktok",
        displayName: "Brand TikTok",
        avatarColor: "from-zinc-600 to-zinc-900",
        avatarInitials: "BT",
        followers: 15000,
        connected: true,
        isBusiness: false,
    },
    {
        id: "acc-yt-1",
        platform: "youtube",
        username: "Creator Channel",
        displayName: "Creator Channel",
        avatarColor: "from-red-500 to-red-700",
        avatarInitials: "CC",
        followers: 42000,
        connected: true,
        isBusiness: false,
    },
    {
        id: "acc-fb-1",
        platform: "facebook",
        username: "Creator Page",
        displayName: "Creator Page",
        avatarColor: "from-blue-500 to-blue-700",
        avatarInitials: "CP",
        followers: 18000,
        connected: true,
        isBusiness: true,
    },
    {
        id: "acc-th-1",
        platform: "threads",
        username: "@creator.threads",
        displayName: "Creator Threads",
        avatarColor: "from-zinc-600 to-zinc-800",
        avatarInitials: "CT",
        followers: 5600,
        connected: true,
        isBusiness: false,
    },
];

export function getAccountsByPlatform(platform: PostOncePlatformId): MockAccount[] {
    return MOCK_ACCOUNTS.filter((a) => a.platform === platform && a.connected);
}

export function getPlatformConfig(id: PostOncePlatformId): PlatformConfig | undefined {
    return POSTONCE_PLATFORMS.find((p) => p.id === id);
}

// Simulated posting flow - returns a promise that resolves with job updates
export function simulatePlatformUpload(
    platform: PostOncePlatformId,
    onUpdate: (status: JobStatus, progress: number, stage: string, errorMessage?: string) => void
): Promise<void> {
    return new Promise((resolve) => {
        const stages: { status: JobStatus; stage: string; duration: number }[] = [
            { status: "queued", stage: "Queued...", duration: 300 },
            { status: "uploading", stage: "Uploading video...", duration: 1500 },
            { status: "processing", stage: "Processing & encoding...", duration: 1200 },
            { status: "processing", stage: "Publishing...", duration: 800 },
        ];

        // Random failure chance for demo (10%)
        const willFail = Math.random() < 0.1;
        const failStage = willFail ? Math.floor(Math.random() * 3) + 1 : -1;

        let currentStage = 0;
        let currentProgress = 0;

        const interval = setInterval(() => {
            if (currentStage >= stages.length) {
                clearInterval(interval);
                if (willFail && failStage >= 0) {
                    onUpdate("failed", 100, "Failed", "Network timeout. Please retry.");
                } else {
                    onUpdate("published", 100, "Published ✓", undefined);
                }
                resolve();
                return;
            }

            const stage = stages[currentStage];
            const stageProgress = ((currentStage + 1) / stages.length) * 100;

            if (willFail && currentStage === failStage) {
                clearInterval(interval);
                onUpdate("failed", stageProgress, "Failed", "Network timeout. Please retry.");
                resolve();
                return;
            }

            onUpdate(stage.status, stageProgress, stage.stage, undefined);
            currentStage++;
        }, 600);
    });
}

// AI Rewrite mock - returns enhanced caption
export function mockAIRewrite(caption: string): string {
    const hooks = [
        "🚀 This changed everything...",
        "POV: You just discovered the secret...",
        "Nobody talks about this enough 👇",
        "I wish I knew this sooner...",
        "The truth about this will shock you 🔥",
    ];
    const ctas = [
        "Save this for later! 📌",
        "Follow for more daily tips ✨",
        "Comment your thoughts below 👇",
        "Share this with someone who needs it 💬",
        "Drop a 🔥 if this helped you!",
    ];
    const hook = hooks[Math.floor(Math.random() * hooks.length)];
    const cta = ctas[Math.floor(Math.random() * ctas.length)];
    const cleaned = caption.trim() || "Just posted a new video";
    return `${hook}\n\n${cleaned}\n\n${cta}`;
}

// Hashtag generator mock
export function mockGenerateHashtags(caption: string): string[] {
    const baseTags = [
        "fyp", "viral", "reels", "shorts", "trending",
        "creator", "content", "video", "explore", "foryou",
    ];
    const nicheTags = [
        "motivation", "lifestyle", "tech", "business", "growth",
        "inspiration", "daily", "tips", "tutorial", "behindthescenes",
    ];
    // Pick 5-8 random tags
    const count = 5 + Math.floor(Math.random() * 4);
    const pool = [...baseTags, ...nicheTags];
    const shuffled = pool.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// Format helpers
export function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function formatDuration(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function formatFollowers(count: number): string {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
}