'use client';

import { Truck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function AnnouncementBar() {
  const { settings } = useStore();
  return (
    <div className="announcement-bar">
      <div className="container announcement-inner">
        <Truck size={14} />
        <span>{settings.announcement}</span>
      </div>
    </div>
  );
}
