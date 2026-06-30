export default function ChatPage() {
  return (
    <div className="flex w-full h-full">
      {/* Sidebar */}
      <div className="w-[320px] border-r">
        Sidebar
      </div>

      {/* Conversation */}
      <div className="flex-1">
        Conversation
      </div>

      {/* Profile */}
      <div className="w-[320px] border-l hidden lg:block">
        Profile
      </div>
    </div>
  );
}