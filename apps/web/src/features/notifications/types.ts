export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "deal" | "task" | "system";
  read: boolean;
  createdAt: string;
  link?: string;
}
