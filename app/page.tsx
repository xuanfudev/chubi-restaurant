'use client';

import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Search,
  Bell,
  MessageSquare,
  User,
} from 'lucide-react';
import Sidebar from './_components/Sidebar';
import ScheduleGrid from './_components/ScheduleGrid';
import PromoHeader from './_components/PromoHeader';

export default function SchedulePage() {
  const [dateRange, setDateRange] = useState({
    start: new Date(2025, 10, 10),
    end: new Date(2025, 10, 16),
  });

  const handlePrevWeek = () => {
    const newStart = new Date(dateRange.start);
    newStart.setDate(newStart.getDate() - 7);
    const newEnd = new Date(dateRange.end);
    newEnd.setDate(newEnd.getDate() - 7);
    setDateRange({ start: newStart, end: newEnd });
  };

  const handleNextWeek = () => {
    const newStart = new Date(dateRange.start);
    newStart.setDate(newStart.getDate() + 7);
    const newEnd = new Date(dateRange.end);
    newEnd.setDate(newEnd.getDate() + 7);
    setDateRange({ start: newStart, end: newEnd });
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex flex-1 flex-col overflow-hidden">
        <PromoHeader />

        {/* Header Section */}
        <div className="border-b border-border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={handlePrevWeek}
                className="rounded-lg p-2 hover:bg-accent"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">
                  {dateRange.start.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="text-muted-foreground">-</span>
                <span className="text-sm font-medium">
                  {dateRange.end.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>

              <button
                onClick={handleNextWeek}
                className="rounded-lg p-2 hover:bg-accent"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button className="rounded-lg bg-accent px-4 py-2 text-accent-foreground hover:bg-accent/80">
                Hôm nay
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex max-w-xs flex-1 items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select className="flex-1 bg-transparent text-sm outline-none">
                <option>Nhà hàng Chú Bi</option>
              </select>
            </div>

            <div className="flex max-w-xs flex-1 items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select className="flex-1 bg-transparent text-sm outline-none">
                <option>Tất cả bộ phận</option>
              </select>
            </div>

            <button className="flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 hover:bg-accent">
              <Plus className="h-4 w-4" />
              <span className="text-sm font-medium">Thêm nhân sự</span>
            </button>
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="flex-1 overflow-auto">
          <ScheduleGrid dateRange={dateRange} />
        </div>
      </main>

      {/* Top Right Actions */}
      <div className="fixed right-6 top-6 flex items-center gap-3">
        <button className="rounded-lg p-2 hover:bg-accent">
          <Search className="h-5 w-5" />
        </button>
        <button className="rounded-lg p-2 hover:bg-accent">
          <MessageSquare className="h-5 w-5" />
        </button>
        <button className="rounded-lg p-2 hover:bg-accent">
          <Bell className="h-5 w-5" />
        </button>
        <button className="rounded-lg p-2 hover:bg-accent">
          <User className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
