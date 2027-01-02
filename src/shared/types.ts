export type NotificationItem = {
  id: string;
  title: string;
  description: string;
  important: boolean;
  agent_id: string | null;
  action: string | null;
  walkthrough_required: boolean;
  read: boolean;
  deadline: string | null;
  created_at: string;
};
