import React, { useMemo } from 'react';
import { TripData, StopType } from '../types';
import { DollarSign, PieChart, TrendingUp, Tag, ShieldAlert, Sparkles, Utensils, Landmark, Compass, Bus, Layers } from 'lucide-react';

interface BudgetOverviewProps {
  trip: TripData;
}

export const BudgetOverview: React.FC<BudgetOverviewProps> = ({ trip }) => {
  const budgetData = useMemo(() => {
    let totalItems = 0;
    let itemsWithCost = 0;
    const categoryCosts: Record<StopType, { count: number; estimatedTotal: number }> = {
      food: { count: 0, estimatedTotal: 0 },
      museum: { count: 0, estimatedTotal: 0 },
      outdoor: { count: 0, estimatedTotal: 0 },
      transport: { count: 0, estimatedTotal: 0 },
      other: { count: 0, estimatedTotal: 0 },
    };

    // Helper parser for costs like "$25", "Free", "€15", "$30 - $50"
    const parseCost = (costStr?: string): number => {
      if (!costStr) return 0;
      if (costStr.toLowerCase().includes('free')) return 0;
      const matches = costStr.match(/\d+(\.\d+)?/g);
      if (matches && matches.length > 0) {
        const nums = matches.map(Number);
        return nums.reduce((a, b) => a + b, 0) / nums.length;
      }
      return 15; // default fallback estimate per stop if vague
    };

    let grandTotal = 0;

    trip.days.forEach((day) => {
      day.stops.forEach((stop) => {
        totalItems++;
        const costVal = parseCost(stop.cost);
        if (stop.cost && !stop.cost.toLowerCase().includes('free')) {
          itemsWithCost++;
        }
        const cat = stop.type in categoryCosts ? stop.type : 'other';
        categoryCosts[cat].count += 1;
        categoryCosts[cat].estimatedTotal += costVal;
        grandTotal += costVal;
      });
    });

    const numDays = Math.max(1, trip.days.length);
    const dailyAverage = (grandTotal / numDays).toFixed(0);

    return {
      grandTotal: grandTotal.toFixed(0),
      dailyAverage,
      totalItems,
      itemsWithCost,
      categoryCosts,
    };
  }, [trip]);

  const maxCategoryTotal = Math.max(
    1,
    ...Object.values(budgetData.categoryCosts).map(
      (c: { count: number; estimatedTotal: number }) => c.estimatedTotal
    )
  );

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-700/80 shadow-xl shadow-slate-100/80 dark:shadow-none space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 mb-2">
              <DollarSign className="w-3.5 h-3.5 mr-1" /> Estimated Expenses
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Budget & Cost Breakdown
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Analysis of estimated activity fees, dining expenses, and daily averages for {trip.tripName}.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20 text-right min-w-[180px]">
            <div className="text-xs font-semibold text-emerald-100 uppercase tracking-wider">Estimated Total</div>
            <div className="text-3xl font-black">${budgetData.grandTotal}</div>
            <div className="text-[11px] text-emerald-100 mt-0.5">~${budgetData.dailyAverage} / day average</div>
          </div>
        </div>

        {/* Highlight Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs font-semibold">
              <PieChart className="w-4 h-4 text-emerald-500" />
              <span>Total Planned Activities</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {budgetData.totalItems} Stops
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Across {trip.days.length} days</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs font-semibold">
              <Tag className="w-4 h-4 text-blue-500" />
              <span>Ticketed / Paid Stops</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {budgetData.itemsWithCost} Paid
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {budgetData.totalItems - budgetData.itemsWithCost} Free / untagged
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs font-semibold">
              <TrendingUp className="w-4 h-4 text-purple-500" />
              <span>Pacing Index</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {(budgetData.totalItems / Math.max(1, trip.days.length)).toFixed(1)} / day
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Balanced activity density</div>
          </div>
        </div>
      </div>

      {/* Category Spend Distribution Bars */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-700/80 shadow-sm space-y-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Layers className="w-5 h-5 text-emerald-500" />
          <span>Category Expense Breakdown</span>
        </h3>

        <div className="space-y-4">
          {/* Food */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="flex items-center text-amber-600 dark:text-amber-400">
                <Utensils className="w-3.5 h-3.5 mr-1.5" /> Food & Dining ({budgetData.categoryCosts.food.count} stops)
              </span>
              <span className="text-slate-800 dark:text-slate-200 font-bold">
                ${budgetData.categoryCosts.food.estimatedTotal.toFixed(0)}
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
              <div
                className="bg-amber-500 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    (budgetData.categoryCosts.food.estimatedTotal / maxCategoryTotal) * 100
                  )}%`,
                }}
              />
            </div>
          </div>

          {/* Museum / Culture */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="flex items-center text-purple-600 dark:text-purple-400">
                <Landmark className="w-3.5 h-3.5 mr-1.5" /> Culture & Museums ({budgetData.categoryCosts.museum.count} stops)
              </span>
              <span className="text-slate-800 dark:text-slate-200 font-bold">
                ${budgetData.categoryCosts.museum.estimatedTotal.toFixed(0)}
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
              <div
                className="bg-purple-500 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    (budgetData.categoryCosts.museum.estimatedTotal / maxCategoryTotal) * 100
                  )}%`,
                }}
              />
            </div>
          </div>

          {/* Outdoors */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="flex items-center text-emerald-600 dark:text-emerald-400">
                <Compass className="w-3.5 h-3.5 mr-1.5" /> Outdoor & Parks ({budgetData.categoryCosts.outdoor.count} stops)
              </span>
              <span className="text-slate-800 dark:text-slate-200 font-bold">
                ${budgetData.categoryCosts.outdoor.estimatedTotal.toFixed(0)}
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    (budgetData.categoryCosts.outdoor.estimatedTotal / maxCategoryTotal) * 100
                  )}%`,
                }}
              />
            </div>
          </div>

          {/* Transport & Transit */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="flex items-center text-blue-600 dark:text-blue-400">
                <Bus className="w-3.5 h-3.5 mr-1.5" /> Transit & Transport ({budgetData.categoryCosts.transport.count} stops)
              </span>
              <span className="text-slate-800 dark:text-slate-200 font-bold">
                ${budgetData.categoryCosts.transport.estimatedTotal.toFixed(0)}
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
              <div
                className="bg-blue-500 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    (budgetData.categoryCosts.transport.estimatedTotal / maxCategoryTotal) * 100
                  )}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Smart Budget Tips */}
      <div className="p-6 rounded-3xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 flex items-start space-x-3 text-amber-900 dark:text-amber-200">
        <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs sm:text-sm">
          <div className="font-bold">Budget Saving Advice</div>
          <p className="leading-relaxed">
            Consider purchasing city tourism passes or multi-day transit cards for {trip.destination || 'your destination'} to save up to 30% on museum admission and metro fares. Booking dining reservations in advance can also prevent unexpected high charges.
          </p>
        </div>
      </div>
    </div>
  );
};
