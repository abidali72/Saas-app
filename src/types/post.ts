import { PlatformId } from "./platforms";
import { PostStatus } from "@/lib/constants";

export interface MediaFile {
  id: string;
  url: string;
  type: "image" | "video" | "text";
  size: number;
  name: string;
}

export interface PostPlatform {
  id: string;
  platform: PlatformId;
  platformPostId?: string;
  status: PostStatus;
  publishedAt?: Date;
  content?: string;
}

export interface Post {
  id: string;
  content: string;
  mediaUrls: string[];
  status: PostStatus;
  scheduledAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  postPlatforms: PostPlatform[];
}

export interface CreatePostInput {
  content: string;
  mediaUrls: string[];
  platforms: PlatformId[];
  scheduledAt?: Date;
}
