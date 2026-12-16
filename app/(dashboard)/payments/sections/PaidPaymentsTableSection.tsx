'use client';

import React from 'react';
import { CalendarDays, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  SearchBar,
  SelectField,
  Badge,
  DataTable,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  EmptyState,
} from '@/components/ui';
import { TPayment } from '@/types';

const STATUS_LABELS: Record<TPayment['status'], string> = {
  lunas: 'Lunas',
  menunggu: 'Menunggu',
  gagal: 'Gagal',
  dikembalikan: 'Dikembalikan',
};

interface PaidPaymentsTableSectionProps {
  payments: TPayment[];
  search: string;
  onSearchChange: (val: string) => void;
  statusFilter: string;
  onStatusFilterChange: (val: string) => void;
  startDate: string;
  endDate: string;
  onStartDateChange: (val: string) => void;
  onEndDateChange: (val: string) => void;
  onResetFilters: () => void;
  onDetailClick: (payment: TPayment) => void;
}

export function PaidPaymentsTableSection({
  payments,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onResetFilters,
  onDetailClick,
}: PaidPaymentsTableSectionProps) {
  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(`${dateStr}T00:00:00`);
    return isNaN(d.getTime())
      ? dateStr
      : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const periodLabel =
    startDate && endDate
      ? `${formatDisplayDate(startDate)} – ${formatDisplayDate(endDate)}`
      : startDate
      ? `Mulai ${formatDisplayDate(startDate)}`
      : endDate
      ? `Sampai ${formatDisplayDate(endDate)}`
      : 'Semua Periode';

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2 bg-raised border border-border rounded-xl px-3 py-1.5 text-[12px] font-medium text-text-main">
            <CalendarDays className="w-4 h-4 text-text-muted shrink-0" />
            <input
              type="date"
              aria-label="Tanggal mulai"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => onStartDateChange(e.target.value)}
              className="bg-transparent text-text-main font-mono text-[12px] focus:outline-none [color-scheme:dark]"
            />
            <span className="text-text-muted">–</span>
            <input
              type="date"
              aria-label="Tanggal akhir"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => onEndDateChange(e.target.value)}
              className="bg-transparent text-text-main font-mono text-[12px] focus:outline-none [color-scheme:dark]"
            />
            {(startDate || endDate) && (
              <button
                type="button"
                title="Hapus filter tanggal"
                onClick={() => {
                  onStartDateChange('');
                  onEndDateChange('');
                }}
                className="text-text-muted hover:text-text-main transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <SelectField
            size="sm"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            options={[
              { value: 'all', label: 'Semua status' },
              { value: 'lunas', label: 'Lunas' },
              { value: 'menunggu', label: 'Menunggu' },
              { value: 'gagal', label: 'Gagal' },
              { value: 'dikembalikan', label: 'Dikembalikan' },
            ]}
          />
        </div>

        <div className="w-full sm:w-72">
          <SearchBar
            size="sm"
            value={search}
            onChange={onSearchChange}
            placeholder="Cari ID / nama pelanggan"
          />
        </div>
      </div>

      {/* Sync status bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-[20px] font-bold text-white">Riwayat Pembayaran • {periodLabel}</h2>
          <Badge variant="aktif">Terhubung Database</Badge>
        </div>
        <span className="text-[12px] text-text-muted">Menampilkan {payments.length} transaksi</span>
      </div>

      {/* Main Table */}
      <div className="rounded-2xl border border-border bg-surface overflow-hidden">
        {payments.length === 0 ? (
          <EmptyState
            title="Transaksi tidak ditemukan"
            description="Tidak ada transaksi pembayaran yang sesuai dengan kata kunci atau filter status."
            actionText="Reset Filter"
            onAction={onResetFilters}
          />
        ) : (
          <DataTable className="border-0 rounded-none">
            <TableHead>
              <tr>
                <TableCell isHeader>Referensi QRIS</TableCell>
                <TableCell isHeader>Booking UUID singkat</TableCell>
                <TableCell isHeader>Pelanggan</TableCell>
                <TableCell isHeader>paid_at</TableCell>
                <TableCell isHeader>Nominal</TableCell>
                <TableCell isHeader>Status pembayaran</TableCell>
                <TableCell isHeader>Aksi</TableCell>
              </tr>
            </TableHead>
            <TableBody>
              {payments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>
                    <p className="text-[14px] font-bold text-text-main font-mono">{p.qrisRef}</p>
                    <p className="text-[12px] text-text-muted mt-0.5 font-mono">{p.qrisId}</p>
                  </TableCell>
                  <TableCell className="text-[12px] text-text-muted font-mono">
                    {p.bookingUuid}
                  </TableCell>
                  <TableCell className="text-[14px] font-bold text-text-main">{p.customer}</TableCell>
                  <TableCell className="text-[12px] font-mono text-text-muted">{p.paidAt}</TableCell>
                  <TableCell className="text-[14px] font-bold text-text-main font-mono">
                    {p.nominal}
                  </TableCell>
                  <TableCell>
                    <Badge variant={p.status}>{STATUS_LABELS[p.status]}</Badge>
                  </TableCell>
                  <TableCell>
                    <button
                      type="button"
                      onClick={() => onDetailClick(p)}
                      className="flex items-center gap-1 text-[12px] font-semibold text-secondary hover:brightness-125 transition-all cursor-pointer"
                    >
                      Detail <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </DataTable>
        )}

        <div className="px-6 py-4 border-t border-border flex items-center justify-between text-[12px]">
          <span className="text-text-muted">
            <span className="font-mono">148</span> paid • <span className="font-mono">1</span> refunded • UUID ditampilkan singkat
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="p-1 text-text-muted hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="w-7 h-7 rounded-md bg-secondary/20 flex items-center justify-center text-secondary font-bold font-mono text-[12px]">
              1
            </div>
            <button
              type="button"
              className="p-1 text-text-muted hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
