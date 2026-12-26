// Ported from MyUILibrary (NorthwindSupplyOrdersMobileFeed) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  ArrowUpRight,
  Home,
  Package,
  MessageSquare,
  ChevronUp,
} from "@/lib/icons";

export interface RecentOrderItem {
  id: string;
  clientName: string;
  orderNumber: string;
  status: 'Packed' | 'In transit' | 'Delivered' | 'Returned' | 'Processing';
  itemCount: number;
}

export interface NorthwindSupplyOrdersMobileFeedProps {
  brandTitle?: string;
  sectionTitle?: string;
  userInitials?: string;
  orders?: RecentOrderItem[];
  className?: string;
  onOrderClick?: (order: RecentOrderItem) => void;
}

export const DEFAULT_SUPPLY_ORDERS: RecentOrderItem[] = [
  {
    id: 'ord-1',
    clientName: 'Northwind',
    orderNumber: 'Order 4192',
    status: 'Packed',
    itemCount: 3,
  },
  {
    id: 'ord-2',
    clientName: 'Cedar Labs',
    orderNumber: 'Order 4188',
    status: 'In transit',
    itemCount: 1,
  },
  {
    id: 'ord-3',
    clientName: 'Harbor Coffee',
    orderNumber: 'Order 4181',
    status: 'Delivered',
    itemCount: 5,
  },
  {
    id: 'ord-4',
    clientName: 'Alder Group',
    orderNumber: 'Order 4174',
    status: 'Delivered',
    itemCount: 2,
  },
  {
    id: 'ord-5',
    clientName: 'Meridian',
    orderNumber: 'Order 4169',
    status: 'Delivered',
    itemCount: 4,
  },
  {
    id: 'ord-6',
    clientName: 'Northwind',
    orderNumber: 'Order 4162',
    status: 'Returned',
    itemCount: 1,
  },
];

export const NorthwindSupplyOrdersMobileFeed: React.FC<NorthwindSupplyOrdersMobileFeedProps> = ({
  brandTitle = 'Northwind Supply',
  sectionTitle = 'RECENT ORDERS',
  userInitials = 'NS',
  orders = DEFAULT_SUPPLY_ORDERS,
  className = '',
  onOrderClick,
}) => {
  const [activeTab, setActiveTab] = useState<'home' | 'orders' | 'messages' | 'more'>('home');

  return (
    <div
      className={`w-full max-w-[390px] mx-auto min-h-[640px] rounded-[38px] bg-[#090A0E] text-slate-200 border border-surface/10 p-5 select-none shadow-2xl space-y-4 text-left relative flex flex-col justify-between overflow-hidden ${className}`}
    >
      <div className="space-y-3.5">
        {/* ================= TOP HEADER BAR ================= */}
        <div className="flex items-center justify-between pt-1">
          <h1 className="text-base font-bold text-white tracking-tight font-sans">
            {brandTitle}
          </h1>

          <div className="w-7 h-7 rounded-full bg-[#181B26] border border-surface/10 flex items-center justify-center text-[10px] font-bold text-fg-subtle font-mono shadow-xs">
            {userInitials}
          </div>
        </div>

        {/* Section Header Label */}
        <div className="text-[11px] font-bold text-fg-muted tracking-wider font-mono">
          {sectionTitle}
        </div>

        {/* ================= RECENT ORDERS CARDS LIST ================= */}
        <div className="space-y-2.5 pb-2">
          {orders.map((order) => (
            <div
              key={order.id}
              onClick={() => onOrderClick?.(order)}
              className="p-3.5 rounded-2xl bg-[#12141C] border border-surface/5 hover:border-surface/15 transition-all space-y-1 group cursor-pointer shadow-xs"
            >
              {/* Client Name & Up-Right Arrow */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-100 group-hover:text-white transition-colors tracking-tight">
                  {order.clientName}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-fg-muted group-hover:text-fg-subtle group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>

              {/* Order Metadata Subtitle */}
              <div className="text-[11px] text-fg-muted font-sans">
                {order.orderNumber} · {order.status} · {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= BOTTOM MOBILE NAVIGATION DOCK ================= */}
      <div className="pt-3 border-t border-surface/5 grid grid-cols-4 gap-1 text-center">
        {/* Home */}
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="flex flex-col items-center gap-1 text-[10px] font-medium cursor-pointer"
        >
          <div
            className={`w-12 h-6 rounded-xl flex items-center justify-center transition-colors ${
              activeTab === 'home' ? 'bg-[#181B26] text-white' : 'text-fg-muted'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
          </div>
          <span className={activeTab === 'home' ? 'text-white font-bold' : 'text-fg-muted'}>
            Home
          </span>
        </button>

        {/* Orders */}
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className="flex flex-col items-center gap-1 text-[10px] font-medium text-fg-muted hover:text-fg-subtle cursor-pointer"
        >
          <div
            className={`w-12 h-6 rounded-xl flex items-center justify-center transition-colors ${
              activeTab === 'orders' ? 'bg-[#181B26] text-white' : 'text-fg-muted'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
          </div>
          <span className={activeTab === 'orders' ? 'text-white font-bold' : 'text-fg-muted'}>
            Orders
          </span>
        </button>

        {/* Messages */}
        <button
          type="button"
          onClick={() => setActiveTab('messages')}
          className="flex flex-col items-center gap-1 text-[10px] font-medium text-fg-muted hover:text-fg-subtle cursor-pointer"
        >
          <div
            className={`w-12 h-6 rounded-xl flex items-center justify-center transition-colors ${
              activeTab === 'messages' ? 'bg-[#181B26] text-white' : 'text-fg-muted'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </div>
          <span className={activeTab === 'messages' ? 'text-white font-bold' : 'text-fg-muted'}>
            Messages
          </span>
        </button>

        {/* More */}
        <button
          type="button"
          onClick={() => setActiveTab('more')}
          className="flex flex-col items-center gap-1 text-[10px] font-medium text-fg-muted hover:text-fg-subtle cursor-pointer"
        >
          <div
            className={`w-12 h-6 rounded-xl flex items-center justify-center transition-colors ${
              activeTab === 'more' ? 'bg-[#181B26] text-white' : 'text-fg-muted'
            }`}
          >
            <ChevronUp className="w-3.5 h-3.5" />
          </div>
          <span className={activeTab === 'more' ? 'text-white font-bold' : 'text-fg-muted'}>
            More
          </span>
        </button>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const SupplyChainOrdersMobileFeed = NorthwindSupplyOrdersMobileFeed;
export const MobileRecentOrdersFeed = NorthwindSupplyOrdersMobileFeed;
export const LogisticsClientOrdersView = NorthwindSupplyOrdersMobileFeed;
