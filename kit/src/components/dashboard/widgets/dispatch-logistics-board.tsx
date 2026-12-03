// Ported from MyUILibrary (DispatchLogisticsBoard) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export type DispatchStatus = 'On time' | 'Watch' | 'Delayed';

export interface DispatchOrder {
  id: string;
  orderName: string;
  orderCode: string; // e.g. "ORD-4418"
  lane: string; // e.g. "Oakland → Reno"
  status: DispatchStatus;
  pallets: number;
  eta: string; // e.g. "11:30" or "Wed 09:20"
}

export interface DispatchTimeWindowGroup {
  id: string;
  windowLabel: string; // e.g. "TODAY 4"
  orders: DispatchOrder[];
}

export interface DispatchLogisticsBoardProps {
  boardTitle?: string;
  initialWindows?: DispatchTimeWindowGroup[];
  onOrderClick?: (order: DispatchOrder) => void;
  className?: string;
}

export const DEFAULT_DISPATCH_WINDOWS: DispatchTimeWindowGroup[] = [
  {
    id: 'today',
    windowLabel: 'TODAY 4',
    orders: [
      {
        id: 'ord-1',
        orderName: 'Tidal Packworks',
        orderCode: 'ORD-4418',
        lane: 'Oakland → Reno',
        status: 'On time',
        pallets: 18,
        eta: '11:30',
      },
      {
        id: 'ord-2',
        orderName: 'Harborline Grocers',
        orderCode: 'ORD-4419',
        lane: 'Tacoma → Boise',
        status: 'Watch',
        pallets: 26,
        eta: '13:45',
      },
      {
        id: 'ord-3',
        orderName: 'Juniper Health Distribution',
        orderCode: 'ORD-4420',
        lane: 'Dallas → Tulsa',
        status: 'On time',
        pallets: 12,
        eta: '16:10',
      },
      {
        id: 'ord-4',
        orderName: 'Blue Orchard Cooperative',
        orderCode: 'ORD-4421',
        lane: 'Fresno → Phoenix',
        status: 'Delayed',
        pallets: 31,
        eta: '18:20',
      },
    ],
  },
  {
    id: 'tomorrow',
    windowLabel: 'TOMORROW 3',
    orders: [
      {
        id: 'ord-5',
        orderName: 'Cedar Mill Provisions',
        orderCode: 'ORD-4423',
        lane: 'Portland → Eugene',
        status: 'On time',
        pallets: 14,
        eta: '08:15',
      },
      {
        id: 'ord-6',
        orderName: 'Ridgeway Medical Supply',
        orderCode: 'ORD-4424',
        lane: 'Denver → Cheyenne',
        status: 'Watch',
        pallets: 22,
        eta: '10:40',
      },
      {
        id: 'ord-7',
        orderName: 'Marble Arch Importers',
        orderCode: 'ORD-4425',
        lane: 'Newark → Hartford',
        status: 'On time',
        pallets: 7,
        eta: '12:00',
      },
    ],
  },
  {
    id: 'this-week',
    windowLabel: 'THIS WEEK 3',
    orders: [
      {
        id: 'ord-8',
        orderName: 'Bellwether Cold Storage',
        orderCode: 'ORD-4428',
        lane: 'Atlanta → Nashville',
        status: 'On time',
        pallets: 24,
        eta: 'Wed 09:20',
      },
      {
        id: 'ord-9',
        orderName: 'Kestrel Outdoor',
        orderCode: 'ORD-4429',
        lane: 'Salt Lake City → Boise',
        status: 'On time',
        pallets: 11,
        eta: 'Thu 11:10',
      },
      {
        id: 'ord-10',
        orderName: 'Vermillion Paper Mills',
        orderCode: 'ORD-4430',
        lane: 'Duluth → Fargo',
        status: 'Watch',
        pallets: 33,
        eta: 'Thu 15:45',
      },
    ],
  },
];

export const DispatchLogisticsBoard: React.FC<DispatchLogisticsBoardProps> = ({
  boardTitle = 'Dispatch board',
  initialWindows = DEFAULT_DISPATCH_WINDOWS,
  onOrderClick,
  className = '',
}) => {
  const [density, setDensity] = useState<'Comfortable' | 'Compact'>('Comfortable');

  const totalOrders = initialWindows.reduce((acc, win) => acc + win.orders.length, 0);

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#0B0C10] text-slate-200 border border-surface/5 p-5 sm:p-7 select-none shadow-2xl ${className}`}
    >
      {/* ================= TOP HEADER WITH DENSITY TOGGLE ================= */}
      <div className="flex items-center justify-between pb-5 border-b border-surface/5">
        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
          {boardTitle}
        </h2>

        {/* Comfortable / Compact Density Pill */}
        <div className="flex items-center bg-[#12141A] p-1 rounded-xl border border-surface/5">
          <button
            type="button"
            onClick={() => setDensity('Comfortable')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              density === 'Comfortable'
                ? 'bg-surface text-fg font-bold shadow-xs'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            Comfortable
          </button>
          <button
            type="button"
            onClick={() => setDensity('Compact')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              density === 'Compact'
                ? 'bg-surface text-fg font-bold shadow-xs'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            Compact
          </button>
        </div>
      </div>

      {/* ================= DATA TABLE WITH TIME WINDOW GROUPS ================= */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
              <th className="py-2.5 px-3 font-medium">Order</th>
              <th className="py-2.5 px-3 font-medium">Lane</th>
              <th className="py-2.5 px-3 font-medium">Status</th>
              <th className="py-2.5 px-3 font-medium text-right">Pallets</th>
              <th className="py-2.5 px-3 font-medium text-right">ETA</th>
            </tr>
          </thead>
          <tbody>
            {initialWindows.map((win) => (
              <React.Fragment key={win.id}>
                {/* Group Section Header Row */}
                <tr className="border-b border-surface/5 bg-[#0E1017]/40">
                  <td
                    colSpan={5}
                    className="py-2.5 px-3 text-[10px] font-mono font-bold tracking-wider text-fg-muted uppercase"
                  >
                    {win.windowLabel}
                  </td>
                </tr>

                {/* Window Orders */}
                {win.orders.map((ord) => (
                  <tr
                    key={ord.id}
                    onClick={() => onOrderClick?.(ord)}
                    className={`border-b border-surface/[0.03] hover:bg-surface/[0.02] transition-colors cursor-pointer group ${
                      density === 'Comfortable' ? 'py-3' : 'py-1.5'
                    }`}
                  >
                    {/* Order Title & Code */}
                    <td className={`px-3 ${density === 'Comfortable' ? 'py-3' : 'py-2'}`}>
                      <div className="flex flex-col leading-tight">
                        <span className="font-semibold text-white group-hover:text-blue-200">
                          {ord.orderName}
                        </span>
                        <span className="text-[10px] font-mono text-fg-muted">
                          {ord.orderCode}
                        </span>
                      </div>
                    </td>

                    {/* Lane */}
                    <td className={`px-3 text-fg-subtle ${density === 'Comfortable' ? 'py-3' : 'py-2'}`}>
                      {ord.lane}
                    </td>

                    {/* Status */}
                    <td className={`px-3 ${density === 'Comfortable' ? 'py-3' : 'py-2'}`}>
                      <div className="flex items-center gap-1.5 text-fg-subtle">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            ord.status === 'On time'
                              ? 'bg-fg-subtle'
                              : ord.status === 'Watch'
                              ? 'bg-amber-400'
                              : 'bg-rose-500'
                          }`}
                        />
                        <span>{ord.status}</span>
                      </div>
                    </td>

                    {/* Pallets Count */}
                    <td
                      className={`px-3 font-mono font-semibold text-white text-right ${
                        density === 'Comfortable' ? 'py-3' : 'py-2'
                      }`}
                    >
                      {ord.pallets}
                    </td>

                    {/* ETA */}
                    <td
                      className={`px-3 font-mono text-fg-subtle text-right ${
                        density === 'Comfortable' ? 'py-3' : 'py-2'
                      }`}
                    >
                      {ord.eta}
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= FOOTER ================= */}
      <div className="pt-4 mt-2 border-t border-surface/5 text-left">
        <span className="text-[11px] font-mono text-fg-muted">
          {totalOrders} orders across {initialWindows.length} windows
        </span>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const LogisticsDispatchGrid = DispatchLogisticsBoard;
export const TimeWindowDispatchBoard = DispatchLogisticsBoard;
export const FleetFreightDispatchTable = DispatchLogisticsBoard;

