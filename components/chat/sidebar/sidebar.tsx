import {
  ConversationList,
  SidebarFooter,
  SidebarHeader,
  SidebarTabs,
} from ".";

export function Sidebar() {
  return (
    <aside className="flex h-full w-full flex-col border-r bg-background">
      <SidebarHeader />

      <SidebarTabs />

      <ConversationList />

      <SidebarFooter />
    </aside>
  );
}