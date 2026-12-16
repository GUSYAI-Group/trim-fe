'use client';

import React, { useState } from 'react';
import { Toast } from '@/components/ui';
import { OperationalScheduleSection } from './sections/OperationalScheduleSection';
import { SpecialHolidaysSection } from './sections/SpecialHolidaysSection';
import { AdvancedConfigSection } from './sections/AdvancedConfigSection';

export default function SettingsPage() {
  const [toastState, setToastState] = useState<{ msg: string; variant: 'success' | 'error' } | null>(null);

  const handleNotify = (msg: string, variant: 'success' | 'error' = 'success') => {
    setToastState({ msg, variant });
  };

  return (
    <div className="space-y-8 relative">
      <header className="space-y-1">
        <h1 className="text-[28px] font-extrabold text-text-main tracking-tight">
          Pengaturan Toko
        </h1>
        <p className="text-text-muted text-[14px]">
          Kelola jam operasional, hari libur, dan konfigurasi TRIM Bandung.
        </p>
      </header>

      <OperationalScheduleSection onNotify={handleNotify} />
      <SpecialHolidaysSection onNotify={handleNotify} />
      <AdvancedConfigSection onNotify={handleNotify} />

      {toastState && (
        <div className="fixed bottom-6 right-6 z-50">
          <Toast
            variant={toastState.variant}
            title={toastState.variant === 'error' ? 'Gagal Menyimpan' : 'Pengaturan Toko'}
            description={toastState.msg}
            onClose={() => setToastState(null)}
          />
        </div>
      )}
    </div>
  );
}
