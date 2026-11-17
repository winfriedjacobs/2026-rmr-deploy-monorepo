import { Link, useNavigate } from "@tanstack/react-router";
import { FileText, List, LogOut, Upload } from "lucide-react";
import { logoutFn } from "~/api/authenticate/login";
import rmrLogo from "~/assets/logo-rmr-neu.jpg";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";

const items = [
  {
    title: "Messprotokolle",
    url: "/messprotokolle/",
    icon: FileText,
  },
  {
    title: "Listen Messwerte",
    url: "/listen-messwerte",
    icon: List,
  },
  {
    title: "Listen Nullwerte",
    url: "/listen-nullwerte",
    icon: List,
  },
  {
    title: "Messkofferdaten",
    url: "/messkoffer",
    icon: Upload,
  },
];

export function AppSidebar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutFn();
    await navigate({ to: "/login" });
  };

  return (
    <Sidebar className="font-narrow">
      <SidebarHeader>
        <div className="flex items-center justify-left p-2">
          <img src={rmrLogo} alt="RMR Logo" className="h-auto w-full" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            <strong>DMS-SDM-Datenbank</strong>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    render={
                      <Link
                        to={item.url}
                        activeProps={{
                          className: "font-bold",
                        }}
                      />
                    }
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout}>
              <LogOut />
              <span>Abmelden</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
