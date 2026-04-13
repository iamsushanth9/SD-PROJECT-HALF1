import {
  LayoutDashboard,
  Compass,
  FolderKanban,
  MessageSquare,
  TrendingUp,
  User,
  Bell,
  LogOut,
  Upload,
  FileCheck,
  PieChart,
  Plus,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const founderItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Explore Projects", url: "/explore", icon: Compass },
  { title: "My Projects", url: "/my-projects", icon: FolderKanban },
  { title: "Create Project", url: "/create-project", icon: Plus },
  { title: "Messages", url: "/chat", icon: MessageSquare },
  { title: "Funding Overview", url: "/investments", icon: TrendingUp },
];

const contributorItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Explore Projects", url: "/explore", icon: Compass },
  { title: "My Applications", url: "/my-applications", icon: FileCheck },
  { title: "Upload Resume", url: "/resume-upload", icon: Upload },
  { title: "Messages", url: "/chat", icon: MessageSquare },
];

const investorItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Explore Projects", url: "/explore", icon: Compass },
  { title: "Portfolio", url: "/portfolio", icon: PieChart },
  { title: "Investments", url: "/investments", icon: TrendingUp },
  { title: "Messages", url: "/chat", icon: MessageSquare },
];

const accountItems = [
  { title: "Profile", url: "/profile", icon: User },
  { title: "Notifications", url: "/notifications", icon: Bell },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const role = user?.role || "founder";

  const mainItems = role === "investor" ? investorItems : role === "contributor" ? contributorItems : founderItems;
  const isActive = (path: string) => location.pathname === path;

  return (
    <Sidebar collapsible="icon">
      <SidebarContent className="pt-2">
        {/* Role badge */}
        {!collapsed && (
          <div className="px-4 py-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-semibold capitalize">
              {role}
            </span>
          </div>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink to={item.url} end activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium">
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {accountItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink to={item.url} end activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium">
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => { logout(); navigate("/"); }}>
                  <LogOut className="mr-2 h-4 w-4" />
                  {!collapsed && <span>Logout</span>}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
