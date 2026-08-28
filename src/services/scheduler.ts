import { Post } from "@/types/post";

class SchedulerService {
  private scheduledTasks: Map<string, NodeJS.Timeout> = new Map();

  async schedule(post: Post, publishAt: Date): Promise<boolean> {
    const now = new Date();
    const delay = publishAt.getTime() - now.getTime();
    if (delay <= 0) return false;
    const timeout = setTimeout(async () => {
      await this.publish(post);
      this.scheduledTasks.delete(post.id);
    }, delay);
    this.scheduledTasks.set(post.id, timeout);
    return true;
  }

  async cancel(postId: string): Promise<boolean> {
    const task = this.scheduledTasks.get(postId);
    if (task) {
      clearTimeout(task);
      this.scheduledTasks.delete(postId);
      return true;
    }
    return false;
  }

  private async publish(_post: Post): Promise<void> {
    // Stub — actual publishing uses SocialPlatformService
    await new Promise((r) => setTimeout(r, 500));
  }
}

export const schedulerService = new SchedulerService();
