import React from "react";

import { Outlet } from "react-router";
import { SidebarInset, SidebarProvider } from "../components/ui/sidebar";
import AppSidebar from "../components/AppSideBar";
const Layout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Layout;
