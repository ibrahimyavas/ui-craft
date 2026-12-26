// Ported from MyUILibrary (RecentOrdersTable) onto kit tokens.
import * as React from "react";
import { useState, useMemo } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/format";
import { OrderItem, OrderStatus } from "@/components/dashboard/_shared/dashboard.types";
import { RECENT_ORDERS } from "@/components/dashboard/_shared/dashboard.data";
import {
  Search,
  ArrowUpDown,
  FileDown,
  Eye,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
} from "@/lib/icons";

export interface RecentOrdersTableProps {
  className?: string;
  onViewOrder?: (order: OrderItem) => void;
  collapsible?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const RecentOrdersTable: React.FC<RecentOrdersTableProps> = ({
  className,
  onViewOrder,
  collapsible = false,
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [orders] = useState<OrderItem[]>(RECENT_ORDERS);

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'completed':
        return <Badge tone="green" dot size="sm" casing="normal">Tamamlandı</Badge>;
      case 'processing':
        return <Badge tone="accent" dot size="sm" casing="normal">İşleniyor</Badge>;
      case 'pending':
        return <Badge tone="yellow" dot size="sm" casing="normal">Beklemede</Badge>;
      case 'cancelled':
        return <Badge tone="red" dot size="sm" casing="normal">İptal Edildi</Badge>;
      default:
        return <Badge tone="neutral" size="sm" casing="normal">{status}</Badge>;
    }
  };

  const filteredOrders = useMemo(() => {
    return orders
      .filter((order) => {
        const matchesSearch =
          order.customerName.toLowerCase().includes(search.toLowerCase()) ||
          order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
          order.product.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'amount') {
          return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
        }
        return 0;
      });
  }, [orders, search, statusFilter, sortBy, sortOrder]);

  const toggleSort = () => {
    setSortBy('amount');
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  };

  const statusOptions = [
    { value: 'all', label: 'Tüm Siparişler' },
    { value: 'completed', label: 'Tamamlananlar' },
    { value: 'processing', label: 'İşlenenler' },
    { value: 'pending', label: 'Bekleyenler' },
    { value: 'cancelled', label: 'İptal Olanlar' },
  ];

  return (
    <Card className={className}>
      <CardHeader variant="bar"
        collapsible={collapsible}
        isCollapsed={isCollapsed}
        onToggleCollapse={onToggleCollapse}
        badgeContent={isCollapsed ? <Badge size="sm" tone="neutral" casing="normal">Gizlendi ({filteredOrders.length} Sipariş)</Badge> : undefined}
        className="flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <CardTitle className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-500" />
            Son İşlemler & Siparişler
          </CardTitle>
          <CardDescription>
            Sistem üzerinden geçen en güncel siparişler ve ödeme durumları
          </CardDescription>
        </div>

        {!isCollapsed && (
          <div
            className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full sm:w-56">
              <Input
                placeholder="Müşteri, sipariş no ara..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                leftIcon={<Search className="w-4 h-4" />}
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {statusOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setStatusFilter(opt.value)}
                  className={`text-xs px-2.5 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap ${
                    statusFilter === opt.value
                      ? 'bg-fg text-canvas '
                      : 'bg-canvas-subtle text-fg-body hover:bg-line '
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent isCollapsed={isCollapsed} className="p-0 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-line bg-surface-muted/70 text-fg-muted font-semibold">
              <th className="py-3.5 px-6">Sipariş No</th>
              <th className="py-3.5 px-6">Müşteri</th>
              <th className="py-3.5 px-6">Ürün / Paket</th>
              <th className="py-3.5 px-6 cursor-pointer select-none hover:text-fg " onClick={toggleSort}>
                <div className="flex items-center gap-1">
                  <span>Tutar</span>
                  <ArrowUpDown className="w-3.5 h-3.5" />
                </div>
              </th>
              <th className="py-3.5 px-6">Durum</th>
              <th className="py-3.5 px-6">Tarih</th>
              <th className="py-3.5 px-6 text-right">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line ">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-surface-muted/80 transition-colors group"
                >
                  <td className="py-4 px-6 font-semibold text-blue-600 dark:text-blue-400">
                    {order.orderNumber}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-canvas-subtle border border-line flex items-center justify-center font-bold text-xs text-fg shrink-0">
                        {order.customerName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-fg ">
                          {order.customerName}
                        </p>
                        <p className="text-xs text-fg-subtle ">
                          {order.customerEmail}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-fg font-medium">
                    {order.product}
                  </td>
                  <td className="py-4 px-6 font-bold text-fg ">
                    {formatCurrency(order.amount, order.currency)}
                  </td>
                  <td className="py-4 px-6">{getStatusBadge(order.status)}</td>
                  <td className="py-4 px-6 text-fg-muted text-xs">
                    {order.date}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-80 group-hover:opacity-100">
                      <Button
                        size="xs"
                        variant="ghost"
                        onClick={() => onViewOrder?.(order)}
                        title="İncele"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="xs"
                        variant="ghost"
                        title="Fatura İndir"
                        onClick={() => alert(`${order.orderNumber} faturası indiriliyor...`)}
                      >
                        <FileDown className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-10 text-fg-subtle">
                  Aramanızla eşleşen sipariş bulunamadı.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </CardContent>

      <CardFooter isCollapsed={isCollapsed} className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-fg-muted ">
        <div>
          Toplam <span className="font-bold text-fg ">{filteredOrders.length}</span> kayıt gösteriliyor
        </div>
        <div className="flex items-center gap-2">
          <Button size="xs" variant="outline" disabled>
            <ChevronLeft className="w-3.5 h-3.5 mr-1" /> Önceki
          </Button>
          <span className="px-2 font-medium">Sayfa 1 / 1</span>
          <Button size="xs" variant="outline" disabled>
            Sonraki <ChevronRight className="w-3.5 h-3.5 ml-1" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};
