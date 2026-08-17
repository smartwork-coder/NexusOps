import { ChatLayout } from "@/features/chat/components/ChatLayout";

export default function ChatPage() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-6 hidden sm:block">
        <h1 className="text-2xl font-bold tracking-tight">Chat</h1>
        <p className="text-muted-foreground">Collaborate with your team in real-time.</p>
      </div>
      
      <ChatLayout />
    </div>
  );
}
