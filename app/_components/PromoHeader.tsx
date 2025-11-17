'use client';

import { X } from 'lucide-react';
import { useState } from 'react';

export default function PromoHeader() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-linear-to-r flex items-center justify-between from-purple-500 to-purple-600 px-6 py-3 text-white">
      <div className="flex items-center gap-3">
        <div className="h-6 w-6 rounded-full bg-white/20"></div>
        <div>
          <p className="text-sm font-medium">Ưu đãi 20% cho 2 tháng đầu</p>
          <p className="text-xs opacity-90">Dùng thử gói Pro còn 14 ngày.</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="rounded bg-white px-4 py-1.5 text-sm font-medium text-purple-600 hover:bg-white/90">
          Xem gói
        </button>
        <button
          onClick={() => setVisible(false)}
          className="rounded p-1 hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
