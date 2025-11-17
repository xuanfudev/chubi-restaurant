import {
  DollarSign,
  UtensilsCrossed,
  CalendarDays,
  Star,
  Search,
  Bell,
  MessageSquare,
  User,
} from 'lucide-react';
import Sidebar from '../_components/Sidebar';
import PromoHeader from '../_components/PromoHeader';

export default function DashboardPage() {
  const stats = [
    {
      label: 'Doanh thu hôm nay',
      value: '12.5 triệu',
      change: '+8.2%',
      icon: DollarSign,
      color: 'bg-primary-100 text-primary-700',
    },
    {
      label: 'Đơn hàng',
      value: '148',
      change: '+3.1%',
      icon: UtensilsCrossed,
      color: 'bg-secondary-300/20 text-secondary-600',
    },
    {
      label: 'Bàn đã đặt',
      value: '22',
      change: '-2.0%',
      icon: CalendarDays,
      color: 'bg-success-500/10 text-success-600',
    },
    {
      label: 'Đánh giá',
      value: '4.8/5',
      change: '+0.1',
      icon: Star,
      color: 'bg-yellow-100 text-yellow-700',
    },
  ];

  const orders = [
    {
      id: '#A1023',
      customer: 'Nguyễn Văn A',
      items: 'Combo nướng 2 người',
      total: '420.000đ',
      status: 'Đã thanh toán',
    },
    {
      id: '#A1024',
      customer: 'Trần Thị B',
      items: 'Ba chỉ heo, Bạch tuộc',
      total: '315.000đ',
      status: 'Đang phục vụ',
    },
    {
      id: '#A1025',
      customer: 'Lê Văn C',
      items: 'Combo gia đình',
      total: '690.000đ',
      status: 'Đã đặt cọc',
    },
    {
      id: '#A1026',
      customer: 'Phạm D',
      items: 'Hàu nướng mỡ hành',
      total: '185.000đ',
      status: 'Đã thanh toán',
    },
  ];

  const topDishes = [
    { name: 'Ba chỉ heo nướng', sold: 124, revenue: '7.4 triệu' },
    { name: 'Bạch tuộc nướng sa tế', sold: 98, revenue: '6.1 triệu' },
    { name: 'Hàu nướng mỡ hành', sold: 82, revenue: '4.9 triệu' },
    { name: 'Combo nướng 2 người', sold: 76, revenue: '8.5 triệu' },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex flex-1 flex-col overflow-hidden">
        <PromoHeader />

        {/* Toolbar */}
        <div className="border-b border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">Tổng quan nhà hàng</h1>
              <p className="text-sm text-muted-foreground">
                Hôm nay • {new Date().toLocaleDateString('vi-VN')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button className="rounded-lg border border-border bg-background px-4 py-2 text-sm hover:bg-accent">
                Xuất báo cáo
              </button>
              <button className="bg-primary-500 hover:bg-primary-600 rounded-lg px-4 py-2 text-sm text-white">
                Tạo khuyến mãi
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {/* Stats */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-border bg-card p-4"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.color}`}
                  >
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`text-xs ${s.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {s.change}
                  </span>
                </div>
                <div className="mt-3 text-2xl font-semibold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Recent Orders */}
            <div className="lg:col-span-2">
              <div className="rounded-lg border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border p-4">
                  <h2 className="text-sm font-semibold">Đơn hàng gần đây</h2>
                  <button className="text-primary-600 text-sm hover:underline">
                    Xem tất cả
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="text-left text-xs text-muted-foreground">
                      <tr className="border-b border-border">
                        <th className="p-3">Mã</th>
                        <th className="p-3">Khách hàng</th>
                        <th className="p-3">Món</th>
                        <th className="p-3">Thành tiền</th>
                        <th className="p-3">Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o.id} className="border-b border-border/50">
                          <td className="p-3 font-medium">{o.id}</td>
                          <td className="p-3">{o.customer}</td>
                          <td className="p-3">{o.items}</td>
                          <td className="p-3">{o.total}</td>
                          <td className="p-3">
                            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Top Dishes */}
            <div>
              <div className="rounded-lg border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border p-4">
                  <h2 className="text-sm font-semibold">Món bán chạy</h2>
                </div>
                <div className="divide-y divide-border">
                  {topDishes.map((d, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4"
                    >
                      <div>
                        <div className="font-medium">{d.name}</div>
                        <div className="text-xs text-muted-foreground">
                          Đã bán • {d.sold}
                        </div>
                      </div>
                      <div className="text-sm font-semibold">{d.revenue}</div>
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
