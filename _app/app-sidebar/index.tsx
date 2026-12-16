import Link from 'next/link';
import { Suspense } from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarTrigger,
} from '@/_shared/ui/sidebar';

import NavMain from './nav-main';

export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon" className="group-data-[side=left]:border-r-0">
      <SidebarHeader className="h-14 i">
        <SidebarMenu className="flex flex-row items-center h-full px-3 gap-x-2.5">
          <SidebarTrigger className={'-mx-0.5'} />
          <Link
            href={'/'}
            className="flex-1 flex items-center text-xl font-extrabold text-foreground  truncate"
          >
            포케무무
          </Link>
        </SidebarMenu>
      </SidebarHeader>
      <Suspense>
        <SidebarContent>
          <NavMain />
        </SidebarContent>
      </Suspense>
    </Sidebar>
  );
}
