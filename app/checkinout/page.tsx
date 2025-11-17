'use client';

import { useState } from 'react';
import { Button } from '@/core/components/atoms/button';
import Sidebar from '../_components/Sidebar';
import PromoHeader from '../_components/PromoHeader';
import {
  Clock,
  LogIn,
  LogOut,
  Search,
  Filter,
  Download,
  Calendar,
  User,
  Bell,
  MessageSquare,
} from 'lucide-react';

type EmployeeStatus = 'checked-in' | 'checked-out' | 'break';

interface Employee {
  id: string;
  name: string;
  position: string;
  avatar?: string;
  status: EmployeeStatus;
  checkInTime?: string;
  checkOutTime?: string;
  breakDuration?: number;
  totalHours?: number;
}

interface TimeLog {
  id: string;
  employeeId: string;
  employeeName: string;
  action: 'check-in' | 'check-out' | 'break-start' | 'break-end';
  timestamp: string;
}

export default function CheckInOut() {
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: '001',
      name: 'Nguyễn Văn An',
      position: 'Đầu bếp',
      status: 'checked-in',
      checkInTime: '08:30',
      totalHours: 3.5,
    },
    {
      id: '002',
      name: 'Trần Thị Bình',
      position: 'Phục vụ',
      status: 'checked-in',
      checkInTime: '09:00',
      totalHours: 3.0,
    },
    {
      id: '003',
      name: 'Lê Văn Cường',
      position: 'Thu ngân',
      status: 'break',
      checkInTime: '08:00',
      breakDuration: 15,
      totalHours: 4.0,
    },
    {
      id: '004',
      name: 'Phạm Thị Dung',
      position: 'Phục vụ',
      status: 'checked-out',
      checkInTime: '06:00',
      checkOutTime: '14:00',
      totalHours: 8.0,
    },
    {
      id: '005',
      name: 'Hoàng Văn Em',
      position: 'Bảo vệ',
      status: 'checked-out',
    },
  ]);

  const [timeLogs, setTimeLogs] = useState<TimeLog[]>([
    {
      id: 'log-1',
      employeeId: '001',
      employeeName: 'Nguyễn Văn An',
      action: 'check-in',
      timestamp: '08:30',
    },
    {
      id: 'log-2',
      employeeId: '002',
      employeeName: 'Trần Thị Bình',
      action: 'check-in',
      timestamp: '09:00',
    },
    {
      id: 'log-3',
      employeeId: '003',
      employeeName: 'Lê Văn Cường',
      action: 'check-in',
      timestamp: '08:00',
    },
    {
      id: 'log-4',
      employeeId: '003',
      employeeName: 'Lê Văn Cường',
      action: 'break-start',
      timestamp: '12:00',
    },
  ]);

  const handleCheckIn = (employeeId: string) => {
    const now = new Date();
    const timeString = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === employeeId
          ? {
              ...emp,
              status: 'checked-in',
              checkInTime: timeString,
              totalHours: 0,
            }
          : emp,
      ),
    );

    const employee = employees.find((e) => e.id === employeeId);
    setTimeLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        employeeId,
        employeeName: employee?.name || '',
        action: 'check-in',
        timestamp: timeString,
      },
      ...prev,
    ]);
  };

  const handleCheckOut = (employeeId: string) => {
    const now = new Date();
    const timeString = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === employeeId
          ? { ...emp, status: 'checked-out', checkOutTime: timeString }
          : emp,
      ),
    );

    const employee = employees.find((e) => e.id === employeeId);
    setTimeLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        employeeId,
        employeeName: employee?.name || '',
        action: 'check-out',
        timestamp: timeString,
      },
      ...prev,
    ]);
  };

  const handleBreak = (employeeId: string) => {
    const employee = employees.find((e) => e.id === employeeId);
    const now = new Date();
    const timeString = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

    if (employee?.status === 'checked-in') {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === employeeId ? { ...emp, status: 'break' } : emp,
        ),
      );
      setTimeLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          employeeId,
          employeeName: employee?.name || '',
          action: 'break-start',
          timestamp: timeString,
        },
        ...prev,
      ]);
    } else if (employee?.status === 'break') {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === employeeId ? { ...emp, status: 'checked-in' } : emp,
        ),
      );
      setTimeLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          employeeId,
          employeeName: employee?.name || '',
          action: 'break-end',
          timestamp: timeString,
        },
        ...prev,
      ]);
    }
  };

  const getStatusColor = (status: EmployeeStatus) => {
    switch (status) {
      case 'checked-in':
        return 'bg-green-100 text-green-700';
      case 'checked-out':
        return 'bg-gray-100 text-gray-700';
      case 'break':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: EmployeeStatus) => {
    switch (status) {
      case 'checked-in':
        return 'Đang làm';
      case 'checked-out':
        return 'Đã về';
      case 'break':
        return 'Nghỉ giải lao';
      default:
        return 'Chưa vào';
    }
  };

  const getActionLabel = (action: string) => {
    switch (action) {
      case 'check-in':
        return 'Vào ca';
      case 'check-out':
        return 'Tan ca';
      case 'break-start':
        return 'Bắt đầu nghỉ';
      case 'break-end':
        return 'Kết thúc nghỉ';
      default:
        return action;
    }
  };

  const checkedInCount = employees.filter(
    (e) => e.status === 'checked-in',
  ).length;
  const onBreakCount = employees.filter((e) => e.status === 'break').length;
  const checkedOutCount = employees.filter(
    (e) => e.status === 'checked-out',
  ).length;

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex flex-1 flex-col overflow-hidden">
        <PromoHeader />

        {/* Header */}
        <div className="border-b border-border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">Chấm công nhân viên</h1>
              <p className="text-sm text-muted-foreground">
                Hôm nay • {new Date().toLocaleDateString('vi-VN')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4" />
                Chọn ngày
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
                Xuất báo cáo
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-background p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-700">
                  <LogIn className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-semibold">{checkedInCount}</div>
                  <div className="text-xs text-muted-foreground">
                    Đang làm việc
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-background p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100 text-yellow-700">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-semibold">{onBreakCount}</div>
                  <div className="text-xs text-muted-foreground">Đang nghỉ</div>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-background p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
                  <LogOut className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-semibold">
                    {checkedOutCount}
                  </div>
                  <div className="text-xs text-muted-foreground">Đã tan ca</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Employee List */}
            <div className="lg:col-span-2">
              <div className="rounded-lg border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border p-4">
                  <h2 className="text-sm font-semibold">Danh sách nhân viên</h2>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5">
                      <Search className="h-4 w-4 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Tìm nhân viên..."
                        className="w-32 bg-transparent text-sm outline-none"
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="divide-y divide-border">
                  {employees.map((emp) => (
                    <div
                      key={emp.id}
                      className="flex items-center justify-between p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-primary-100 text-primary-700 flex h-10 w-10 items-center justify-center rounded-full font-semibold">
                          {emp.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium">{emp.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {emp.position}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right text-sm">
                          {emp.checkInTime && (
                            <div className="text-muted-foreground">
                              Vào: {emp.checkInTime}
                            </div>
                          )}
                          {emp.totalHours !== undefined &&
                            emp.totalHours > 0 && (
                              <div className="font-medium">
                                {emp.totalHours}h
                              </div>
                            )}
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(emp.status)}`}
                        >
                          {getStatusLabel(emp.status)}
                        </span>
                        <div className="flex gap-1">
                          {emp.status === 'checked-out' ? (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleCheckIn(emp.id)}
                            >
                              <LogIn className="h-4 w-4" />
                            </Button>
                          ) : (
                            <>
                              <Button
                                size="sm"
                                variant={
                                  emp.status === 'break' ? 'default' : 'outline'
                                }
                                onClick={() => handleBreak(emp.id)}
                              >
                                <Clock className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleCheckOut(emp.id)}
                              >
                                <LogOut className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Time Log */}
            <div>
              <div className="rounded-lg border border-border bg-card">
                <div className="border-b border-border p-4">
                  <h2 className="text-sm font-semibold">Lịch sử chấm công</h2>
                </div>
                <div className="max-h-[600px] divide-y divide-border overflow-auto">
                  {timeLogs.map((log) => (
                    <div key={log.id} className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-primary-100 text-primary-700 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                          {log.action === 'check-in' ? (
                            <LogIn className="h-4 w-4" />
                          ) : log.action === 'check-out' ? (
                            <LogOut className="h-4 w-4" />
                          ) : (
                            <Clock className="h-4 w-4" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium">
                            {log.employeeName}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {getActionLabel(log.action)}
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">
                            {log.timestamp}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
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
