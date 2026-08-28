export interface User {
  id: string;
  name?: string;
  email: string;
  image?: string;
  role: "user" | "admin";
  plan: string;
  createdAt: Date;
}

export interface Subscription {
  id: string;
  plan: string;
  status: string;
  currentPeriodEnd?: Date;
}

export interface ApiKey {
  id: string;
  platform: string;
  key: string;
  createdAt: Date;
}
