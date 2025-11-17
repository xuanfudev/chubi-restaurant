'use client';

import {
  ChevronLeft,
  LayoutDashboard,
  Calendar,
  Users,
  Clock,
  HelpCircle,
  FileText,
  BarChart3,
  MoreVertical,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: Calendar, label: 'Schedule', href: '/' },
    { icon: null, label: 'Schedules', href: '#', indent: true },
    { icon: null, label: 'Time Off', href: '#', indent: true },
    { icon: null, label: 'Availability', href: '#', indent: true },
    { icon: null, label: 'Shift Pool', href: '#', indent: true },
    { icon: Users, label: 'Team', href: '#' },
    { icon: Users, label: 'Hiring', href: '#' },
    { icon: FileText, label: 'Tasks', href: '#' },
    { icon: Clock, label: 'Log Book', href: '#' },
    { icon: Clock, label: 'Chấm công', href: '/checkinout' },
    { icon: MoreVertical, label: 'Tip Management', href: '#' },
    { icon: BarChart3, label: 'Payroll', href: '#', badge: '3 MONTHS FREE' },
    { icon: BarChart3, label: 'Reports', href: '#' },
    { icon: HelpCircle, label: 'Apps & Integrations', href: '#' },
    { icon: HelpCircle, label: 'Quick Start', href: '#', badge: 'GUIDE' },
  ];

  return (
    <aside className="border-sidebar-border flex w-64 flex-col border-r bg-background">
      {/* Logo */}
      <div className="border-sidebar-border border-b p-4">
        <div className="flex items-center gap-3">
          <div className="bg-sidebar-primary text-sidebar-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg font-bold">
            V7
          </div>
          <ChevronLeft className="hover:text-sidebar-accent ml-auto h-4 w-4 cursor-pointer" />
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item, index) => {
          const isActive = item.href !== '#' && pathname === item.href;
          const classes = `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
            item.indent ? 'pl-12' : ''
          } ${
            isActive
              ? 'bg-sidebar-primary text-sidebar-primary-foreground'
              : 'text-sidebar-foreground hover:bg-sidebar-accent'
          }`;

          if (item.href === '#') {
            return (
              <div key={index} className={classes}>
                {item.icon && <item.icon className="h-5 w-5 shrink-0" />}
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="rounded bg-destructive px-2 py-1 text-xs text-destructive-foreground">
                    {item.badge}
                  </span>
                )}
              </div>
            );
          }

          return (
            <Link key={index} href={item.href} className={classes}>
              {item.icon && <item.icon className="h-5 w-5 shrink-0" />}
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className="rounded bg-destructive px-2 py-1 text-xs text-destructive-foreground">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-sidebar-border border-t p-4">
        <button className="text-sidebar-foreground hover:text-sidebar-accent flex w-full items-center gap-3 text-sm">
          <HelpCircle className="h-5 w-5" />
          <span>Help</span>
        </button>
      </div>
    </aside>
  );
}
