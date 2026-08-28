import { prisma } from "@/lib/prisma";
import { decryptPayload } from "@/services/vault";

export type AgentAuthMethod = "oauth" | "credentials" | "cookies";

export interface BrowserAgentConfig {
  headless: boolean;
  userAgent?: string;
  viewport?: { width: number; height: number };
  timeout: number;
  retryCount: number;
  retryDelay: number;
}

export interface BrowserSession {
  platform: string;
  authMethod: AgentAuthMethod;
  cookies?: Record<string, string>[];
  credentials?: { username: string; password: string };
}

export interface PublishAction {
  type: "post" | "reply" | "repost" | "schedule";
  content: string;
  mediaUrls: string[];
  metadata?: Record<string, string>;
}

export interface BrowserActionResult {
  success: boolean;
  platform: string;
  postUrl?: string;
  postId?: string;
  error?: string;
  screenshot?: string;
  htmlSnapshot?: string;
  logs: BrowserActionLog[];
}

export interface BrowserActionLog {
  timestamp: Date;
  action: string;
  status: "info" | "success" | "warning" | "error";
  message: string;
  screenshot?: string;
}

export class BrowserAgent {
  private config: BrowserAgentConfig;
  private logs: BrowserActionLog[] = [];

  constructor(config?: Partial<BrowserAgentConfig>) {
    this.config = {
      headless: config?.headless ?? true,
      userAgent: config?.userAgent ?? "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
      viewport: config?.viewport ?? { width: 1280, height: 800 },
      timeout: config?.timeout ?? 30000,
      retryCount: config?.retryCount ?? 3,
      retryDelay: config?.retryDelay ?? 2000,
    };
  }

  private log(action: string, status: BrowserActionLog["status"], message: string, screenshot?: string) {
    this.logs.push({ timestamp: new Date(), action, status, message, screenshot });
  }

  getLogs(): BrowserActionLog[] {
    return [...this.logs];
  }

  async loadSession(userId: string, platform: string): Promise<BrowserSession | null> {
    const credential = await prisma.platformCredential.findUnique({
      where: { platform_userId_type: { platform, userId, type: "credentials" } },
    });
    if (credential) {
      const decrypted = JSON.parse(decryptPayload(credential.encryptedPayload));
      this.log("auth", "info", `Loading credential-based session for ${platform}`);
      return {
        platform,
        authMethod: "cookies" as AgentAuthMethod,
        cookies: decrypted.cookies ? JSON.parse(decrypted.cookies) : undefined,
        credentials: decrypted.username ? { username: decrypted.username, password: decrypted.password } : undefined,
      };
    }

    const socialAccount = await prisma.socialAccount.findUnique({
      where: { platform_userId: { platform, userId } },
    });
    if (socialAccount && socialAccount.status === "connected") {
      this.log("auth", "info", `Loading OAuth session for ${platform}`);
      return {
        platform,
        authMethod: "oauth",
        credentials: { username: socialAccount.username ?? "", password: socialAccount.accessToken },
      };
    }

    this.log("auth", "error", `No session available for ${platform}`);
    return null;
  }

  async navigate(page: any, url: string): Promise<boolean> {
    try {
      this.log("navigate", "info", `Navigating to ${url}`);
      await page.goto(url, { waitUntil: "networkidle", timeout: this.config.timeout });
      this.log("navigate", "success", `Successfully loaded ${url}`);
      return true;
    } catch (err: any) {
      this.log("navigate", "error", `Failed to navigate to ${url}: ${err.message}`);
      return false;
    }
  }

  async waitAndType(page: any, selector: string, text: string, delay = 50): Promise<boolean> {
    try {
      await page.waitForSelector(selector, { timeout: this.config.timeout });
      await page.click(selector);
      await page.fill(selector, "");
      if (delay > 0) {
        for (const char of text) {
          await page.type(selector, char, { delay: Math.floor(Math.random() * delay) + 10 });
        }
      } else {
        await page.fill(selector, text);
      }
      this.log("type", "success", `Typed into ${selector}`);
      return true;
    } catch (err: any) {
      this.log("type", "error", `Failed to type into ${selector}: ${err.message}`);
      return false;
    }
  }

  async waitAndClick(page: any, selector: string): Promise<boolean> {
    try {
      await page.waitForSelector(selector, { timeout: this.config.timeout });
      await page.click(selector);
      this.log("click", "success", `Clicked ${selector}`);
      return true;
    } catch (err: any) {
      this.log("click", "error", `Failed to click ${selector}: ${err.message}`);
      return false;
    }
  }

  async uploadFile(page: any, selector: string, filePath: string): Promise<boolean> {
    try {
      const input = await page.waitForSelector(selector, { timeout: this.config.timeout });
      await input.setInputFiles(filePath);
      this.log("upload", "success", `Uploaded file to ${selector}`);
      return true;
    } catch (err: any) {
      this.log("upload", "error", `Failed to upload file to ${selector}: ${err.message}`);
      return false;
    }
  }

  async waitForNavigation(page: any, urlPattern?: string): Promise<boolean> {
    try {
      if (urlPattern) {
        await page.waitForURL(urlPattern, { timeout: this.config.timeout });
      } else {
        await page.waitForLoadState("networkidle", { timeout: this.config.timeout });
      }
      this.log("navigation", "success", "Page navigation completed");
      return true;
    } catch (err: any) {
      this.log("navigation", "error", `Navigation wait failed: ${err.message}`);
      return false;
    }
  }

  async injectCookies(page: any, cookies: Record<string, string>[]): Promise<void> {
    if (cookies && cookies.length > 0) {
      await page.context().addCookies(cookies);
      this.log("cookies", "success", `Injected ${cookies.length} cookies`);
    }
  }

  async detectAndHandleLogin(page: any, platform: string): Promise<boolean> {
    const loginIndicators: Record<string, { selector: string; url?: string }[]> = {
      telegram: [{ selector: "input[name='phone_number']" }, { selector: "input[type='tel']" }],
      whatsapp: [{ selector: "input[name='phone']" }],
      discord: [{ selector: "input[name='email']" }, { selector: "input[type='email']" }],
      pinterest: [{ selector: "input[name='id']" }, { selector: "input[type='email']" }],
      reddit: [{ selector: "input[name='loginUsername']" }, { selector: "input[name='user']" }],
      tumblr: [{ selector: "input[name='email']" }],
      medium: [{ selector: "input[name='email']" }, { selector: "input[type='email']" }],
      blogger: [{ selector: "input[type='email']" }],
    };

    const indicators = loginIndicators[platform] || [];
    for (const indicator of indicators) {
      try {
        const el = await page.$(indicator.selector);
        if (el) {
          this.log("login", "warning", `Login form detected for ${platform}`);
          return true;
        }
      } catch {
        continue;
      }
    }
    return false;
  }

  async takeScreenshot(page: any): Promise<string> {
    try {
      const path = `/tmp/agent-screenshots/${Date.now()}.png`;
      await page.screenshot({ path, fullPage: true });
      this.log("screenshot", "info", `Screenshot saved to ${path}`);
      return path;
    } catch {
      return "";
    }
  }

  async executePublish(
    platform: string,
    action: PublishAction,
    session: BrowserSession
  ): Promise<BrowserActionResult> {
    this.logs = [];
    this.log("start", "info", `Starting browser agent for ${platform}: ${action.type}`);

    let chromium: any;
    try {
      chromium = require("playwright")?.chromium;
    } catch {
      this.log("start", "error", "Playwright is not installed. Install it with: npm install playwright");
      return { success: false, platform, error: "Playwright dependency not available in this environment", logs: this.getLogs() };
    }
    if (!chromium) {
      this.log("start", "error", "Playwright is not installed");
      return { success: false, platform, error: "Playwright dependency not available", logs: this.getLogs() };
    }

    const browser = await chromium.launch({
      headless: this.config.headless,
      args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
    });

    const context = await browser.newContext({
      userAgent: this.config.userAgent,
      viewport: this.config.viewport,
    });

    if (session.cookies) {
      await this.injectCookies(context, session.cookies);
    }

    const page = await context.newPage();

    try {
      const platformActions = this.getPlatformActions(platform);
      if (!platformActions) {
        return {
          success: false, platform,
          error: `No browser actions defined for ${platform}`,
          logs: this.getLogs(),
        };
      }

      const loginDetected = await this.detectAndHandleLogin(page, platform);
      if (loginDetected) {
        this.log("login", "warning", "Login required. Attempting auto-login...");
        if (session.credentials) {
          await this.attemptLogin(page, platform, session.credentials);
        }
      }

      const result = await this.retryPublish(page, platform, platformActions, action);
      this.log("complete", result.success ? "success" : "error", result.success ? "Published successfully" : "Publish failed");
      return { ...result, logs: this.getLogs() };
    } finally {
      await browser.close();
    }
  }

  private async retryPublish(
    page: any,
    platform: string,
    actions: PlatformBrowserActions,
    action: PublishAction
  ): Promise<BrowserActionResult> {
    let lastError: string | undefined;

    for (let attempt = 0; attempt < this.config.retryCount; attempt++) {
      if (attempt > 0) {
        this.log("retry", "warning", `Retry attempt ${attempt + 1}/${this.config.retryCount}`);
        await new Promise((r) => setTimeout(r, this.config.retryDelay));
      }

      try {
        await actions.prePublish?.(page, this);
        await actions.navigateToComposer(page, this, action);

        for (const mediaUrl of action.mediaUrls) {
          await actions.uploadMedia?.(page, this, mediaUrl);
        }

        await actions.enterContent?.(page, this, action.content);

        const published = await actions.submit?.(page, this);
        if (published) {
          const postUrl = await actions.getPostUrl?.(page, this);
          return { success: true, platform, postUrl, postId: postUrl?.split("/").pop(), logs: this.getLogs() };
        }
      } catch (err: any) {
        lastError = err.message;
        this.log("error", "error", `Attempt ${attempt + 1} failed: ${err.message}`);
      }
    }

    return { success: false, platform, error: lastError || "All retry attempts failed", logs: this.getLogs() };
  }

  private async attemptLogin(page: any, platform: string, credentials: { username: string; password: string }): Promise<boolean> {
    const loginActions: Record<string, (p: any, c: { username: string; password: string }) => Promise<boolean>> = {
      telegram: async (p, c) => {
        await this.waitAndType(p, "input[name='phone_number']", c.username);
        await this.waitAndClick(p, "button[type='submit']");
        await new Promise((r) => setTimeout(r, 3000));
        await this.waitAndType(p, "input[name='password']", c.password);
        await this.waitAndClick(p, "button[type='submit']");
        return true;
      },
      discord: async (p, c) => {
        await this.waitAndType(p, "input[name='email']", c.username);
        await this.waitAndType(p, "input[name='password']", c.password);
        await this.waitAndClick(p, "button[type='submit']");
        return true;
      },
      pinterest: async (p, c) => {
        await this.waitAndType(p, "input[name='id']", c.username);
        await this.waitAndClick(p, "button[type='submit']");
        await new Promise((r) => setTimeout(r, 2000));
        await this.waitAndType(p, "input[name='password']", c.password);
        await this.waitAndClick(p, "button[type='submit']");
        return true;
      },
      reddit: async (p, c) => {
        await this.waitAndType(p, "input[name='loginUsername']", c.username);
        await this.waitAndType(p, "input[name='loginPassword']", c.password);
        await this.waitAndClick(p, "button[type='submit']");
        return true;
      },
      tumblr: async (p, c) => {
        await this.waitAndType(p, "input[name='email']", c.username);
        await this.waitAndClick(p, "button[data-testid='signup_determine_btn']");
        await new Promise((r) => setTimeout(r, 2000));
        await this.waitAndType(p, "input[name='password']", c.password);
        await this.waitAndClick(p, "button[data-testid='signup_signin_btn']");
        return true;
      },
      medium: async (p, c) => {
        await this.waitAndClick(p, "a[href*='sign']");
        await new Promise((r) => setTimeout(r, 2000));
        await this.waitAndType(p, "input[name='email']", c.username);
        await this.waitAndClick(p, "button[type='submit']");
        await new Promise((r) => setTimeout(r, 3000));
        await this.waitAndType(p, "input[name='password']", c.password);
        await this.waitAndClick(p, "button[type='submit']");
        return true;
      },
    };

    const action = loginActions[platform];
    if (!action) return false;

    try {
      await action(page, credentials);
      await this.waitForNavigation(page);
      this.log("login", "success", `Auto-login successful for ${platform}`);
      return true;
    } catch (err: any) {
      this.log("login", "error", `Auto-login failed for ${platform}: ${err.message}`);
      return false;
    }
  }

  private getPlatformActions(platform: string): PlatformBrowserActions | null {
    return platformActions[platform] || null;
  }
}

interface PlatformBrowserActions {
  prePublish?: (page: any, agent: BrowserAgent) => Promise<void>;
  navigateToComposer: (page: any, agent: BrowserAgent, action: PublishAction) => Promise<void>;
  uploadMedia?: (page: any, agent: BrowserAgent, mediaUrl: string) => Promise<void>;
  enterContent: (page: any, agent: BrowserAgent, content: string) => Promise<void>;
  submit: (page: any, agent: BrowserAgent) => Promise<boolean>;
  getPostUrl?: (page: any, agent: BrowserAgent) => Promise<string | undefined>;
}

const platformActions: Record<string, PlatformBrowserActions> = {
  telegram: {
    navigateToComposer: async (page, agent, _action) => {
      await agent.navigate(page, "https://web.telegram.org");
      await agent.waitAndClick(page, "a[href*='im']");
    },
    enterContent: async (page, agent, content) => {
      await agent.waitAndType(page, "div[contenteditable='true']", content);
    },
    uploadMedia: async (page, agent, mediaUrl) => {
      await agent.waitAndClick(page, "input[type='file']");
    },
    submit: async (page, _agent) => {
      await page.press("div[contenteditable='true']", "Enter");
      await new Promise((r) => setTimeout(r, 2000));
      return true;
    },
  },
  whatsapp: {
    navigateToComposer: async (page, agent, _action) => {
      await agent.navigate(page, "https://web.whatsapp.com");
    },
    enterContent: async (page, agent, content) => {
      await agent.waitAndType(page, "div[contenteditable='true']", content);
    },
    uploadMedia: async (page, agent, _mediaUrl) => {
      await agent.waitAndClick(page, "div[title='Attach']");
    },
    submit: async (page, _agent) => {
      await page.press("div[contenteditable='true']", "Enter");
      await new Promise((r) => setTimeout(r, 2000));
      return true;
    },
  },
  discord: {
    navigateToComposer: async (page, agent, _action) => {
      await agent.navigate(page, "https://discord.com/app");
      await new Promise((r) => setTimeout(r, 5000));
    },
    enterContent: async (page, agent, content) => {
      await agent.waitAndType(page, "div[role='textbox']", content);
    },
    uploadMedia: async (page, agent, _mediaUrl) => {
      await agent.waitAndClick(page, "input[type='file']");
    },
    submit: async (page, _agent) => {
      await page.press("div[role='textbox']", "Enter");
      await new Promise((r) => setTimeout(r, 1500));
      return true;
    },
  },
  pinterest: {
    navigateToComposer: async (page, agent, action) => {
      await agent.navigate(page, "https://www.pinterest.com/pin-builder/");
      await new Promise((r) => setTimeout(r, 3000));
    },
    enterContent: async (page, agent, content) => {
      await agent.waitAndType(page, "div[contenteditable='true']", content);
    },
    uploadMedia: async (page, agent, _mediaUrl) => {
      await agent.waitAndClick(page, "input[type='file']");
      await new Promise((r) => setTimeout(r, 5000));
    },
    submit: async (page, agent) => {
      await agent.waitAndClick(page, "button[data-test-id='create-pin-button']");
      await agent.waitForNavigation(page);
      return true;
    },
    getPostUrl: async (page, _agent) => {
      return page.url();
    },
  },
  reddit: {
    navigateToComposer: async (page, agent, action) => {
      await agent.navigate(page, "https://www.reddit.com/submit");
      await new Promise((r) => setTimeout(r, 3000));
    },
    enterContent: async (page, agent, content) => {
      await agent.waitAndType(page, "div[contenteditable='true']", content);
    },
    uploadMedia: async (page, agent, _mediaUrl) => {
      const fileInput = await page.$("input[type='file']");
      if (fileInput) await fileInput.setInputFiles(_mediaUrl);
    },
    submit: async (page, agent) => {
      await agent.waitAndClick(page, "button[type='submit']");
      await agent.waitForNavigation(page);
      return true;
    },
    getPostUrl: async (page, _agent) => page.url(),
  },
  tumblr: {
    navigateToComposer: async (page, agent, action) => {
      await agent.navigate(page, "https://www.tumblr.com/new/text");
      await new Promise((r) => setTimeout(r, 3000));
    },
    enterContent: async (page, agent, content) => {
      await agent.waitAndType(page, "div[contenteditable='true']", content);
    },
    uploadMedia: async (page, agent, _mediaUrl) => {
      await agent.waitAndClick(page, "button[aria-label='Add image']");
    },
    submit: async (page, agent) => {
      await agent.waitAndClick(page, "button[type='submit']");
      await agent.waitForNavigation(page);
      return true;
    },
    getPostUrl: async (page, _agent) => page.url(),
  },
  medium: {
    navigateToComposer: async (page, agent, action) => {
      await agent.navigate(page, "https://medium.com/new-story");
      await new Promise((r) => setTimeout(r, 4000));
    },
    enterContent: async (page, agent, content) => {
      await agent.waitAndType(page, "div[contenteditable='true']", content);
    },
    uploadMedia: async (page, agent, _mediaUrl) => {
      await agent.waitAndClick(page, "button[aria-label='Add an image']");
    },
    submit: async (page, agent) => {
      await agent.waitAndClick(page, "button[data-action='publish']");
      await new Promise((r) => setTimeout(r, 2000));
      await agent.waitAndClick(page, "button[data-action='confirm-publish']");
      await agent.waitForNavigation(page);
      return true;
    },
    getPostUrl: async (page, _agent) => page.url(),
  },
  blogger: {
    navigateToComposer: async (page, agent, _action) => {
      await agent.navigate(page, "https://www.blogger.com");
      await new Promise((r) => setTimeout(r, 3000));
    },
    enterContent: async (page, agent, content) => {
      await agent.waitAndType(page, "div[contenteditable='true']", content);
    },
    uploadMedia: async (page, agent, _mediaUrl) => {
      await agent.waitAndClick(page, "input[type='file']");
    },
    submit: async (page, agent) => {
      await agent.waitAndClick(page, "div[role='button'][aria-label='Publish']");
      await agent.waitForNavigation(page);
      return true;
    },
    getPostUrl: async (page, _agent) => page.url(),
  },
};
