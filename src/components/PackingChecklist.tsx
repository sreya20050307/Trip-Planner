import React, { useState, useMemo } from 'react';
import { TripData } from '../types';
import { Briefcase, Check, Plus, Trash2, ShieldCheck, Sparkles, Shirt, Camera, Smartphone, FileText } from 'lucide-react';

interface PackingChecklistProps {
  trip: TripData;
}

interface PackingCategory {
  title: string;
  icon: React.FC<{ className?: string }>;
  items: { id: string; text: string; completed: boolean }[];
}

export const PackingChecklist: React.FC<PackingChecklistProps> = ({ trip }) => {
  // Generate initial packing list tailored to duration & destination
  const initialCategories = useMemo(() => {
    const numDays = trip.days.length || 3;
    const dest = trip.destination || 'your destination';

    return [
      {
        title: 'Documents & Essentials',
        icon: FileText,
        items: [
          { id: 'doc-1', text: 'Passport / Photo ID', completed: false },
          { id: 'doc-2', text: 'Flight & Hotel Confirmations', completed: false },
          { id: 'doc-3', text: 'Credit Cards & Local Currency', completed: false },
          { id: 'doc-4', text: 'Travel Insurance Policy', completed: false },
        ],
      },
      {
        title: `Clothing & Apparel (${numDays} Days)`,
        icon: Shirt,
        items: [
          { id: 'cloth-1', text: `${numDays + 1} Shirts / Tops`, completed: false },
          { id: 'cloth-2', text: `${Math.ceil(numDays / 2)} Pants / Bottoms`, completed: false },
          { id: 'cloth-3', text: 'Comfortable Walking Shoes', completed: false },
          { id: 'cloth-4', text: `Weather-appropriate outerwear for ${dest}`, completed: false },
          { id: 'cloth-5', text: `${numDays + 1} Pairs of Socks & Underwear`, completed: false },
        ],
      },
      {
        title: 'Electronics & Tech',
        icon: Smartphone,
        items: [
          { id: 'tech-1', text: 'Smartphone & Charger', completed: false },
          { id: 'tech-2', text: 'Power Bank / Portable Battery', completed: false },
          { id: 'tech-3', text: 'Universal Power Adapter', completed: false },
          { id: 'tech-4', text: 'Noise-Canceling Headphones', completed: false },
        ],
      },
      {
        title: 'Daypack & Sightseeing Kit',
        icon: Camera,
        items: [
          { id: 'day-1', text: 'Reusable Water Bottle', completed: false },
          { id: 'day-2', text: 'Sunscreen & Sunglasses', completed: false },
          { id: 'day-3', text: 'Compact Umbrella / Rain Shell', completed: false },
          { id: 'day-4', text: 'Small First-Aid & Medications', completed: false },
        ],
      },
    ];
  }, [trip]);

  const [categories, setCategories] = useState<PackingCategory[]>(initialCategories);
  const [newItemText, setNewItemText] = useState('');
  const [selectedCatIdx, setSelectedCatIdx] = useState(0);

  const toggleItem = (catIdx: number, itemId: string) => {
    setCategories((prev) =>
      prev.map((cat, idx) => {
        if (idx !== catIdx) return cat;
        return {
          ...cat,
          items: cat.items.map((item) =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
          ),
        };
      })
    );
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;

    setCategories((prev) =>
      prev.map((cat, idx) => {
        if (idx !== selectedCatIdx) return cat;
        return {
          ...cat,
          items: [
            ...cat.items,
            { id: `custom-${Date.now()}`, text: newItemText.trim(), completed: false },
          ],
        };
      })
    );
    setNewItemText('');
  };

  const removeItem = (catIdx: number, itemId: string) => {
    setCategories((prev) =>
      prev.map((cat, idx) => {
        if (idx !== catIdx) return cat;
        return {
          ...cat,
          items: cat.items.filter((item) => item.id !== itemId),
        };
      })
    );
  };

  // Calculate overall completion percentage
  const stats = useMemo(() => {
    let total = 0;
    let completed = 0;
    categories.forEach((cat) => {
      cat.items.forEach((item) => {
        total++;
        if (item.completed) completed++;
      });
    });
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percentage };
  }, [categories]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-700/80 shadow-xl shadow-slate-100/80 dark:shadow-none space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center text-xs font-bold px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800 mb-2">
              <Briefcase className="w-3.5 h-3.5 mr-1" /> Smart Assistant
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Packing & Prep Checklist
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Custom luggage checklist for your {trip.days.length}-day trip to {trip.destination || 'your destination'}.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/20 text-center min-w-[160px]">
            <div className="text-xs font-semibold text-purple-200 uppercase tracking-wider">Packed Status</div>
            <div className="text-3xl font-black">{stats.percentage}%</div>
            <div className="text-[11px] text-purple-200 mt-0.5">
              {stats.completed} of {stats.total} items
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
            <div
              className="bg-purple-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${stats.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quick Add Custom Item Form */}
      <form onSubmit={addItem} className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center gap-3">
        <select
          value={selectedCatIdx}
          onChange={(e) => setSelectedCatIdx(Number(e.target.value))}
          className="px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={idx}>
              {cat.title}
            </option>
          ))}
        </select>

        <input
          type="text"
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
          placeholder="Add custom packing item (e.g. Swimming Goggles)..."
          className="flex-1 w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        <button
          type="submit"
          disabled={!newItemText.trim()}
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs sm:text-sm disabled:opacity-50 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Item</span>
        </button>
      </form>

      {/* Category Lists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, catIdx) => {
          const Icon = cat.icon;
          return (
            <div
              key={catIdx}
              className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-4"
            >
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400">
                  <Icon className="w-4 h-4" />
                </div>
                <span>{cat.title}</span>
              </h3>

              <div className="space-y-2">
                {cat.items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => toggleItem(catIdx, item.id)}
                    className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                      item.completed
                        ? 'bg-purple-50/50 dark:bg-purple-950/30 border-purple-200/60 dark:border-purple-900/40 text-slate-400 line-through'
                        : 'bg-slate-50/80 dark:bg-slate-900/50 border-slate-100 dark:border-slate-700/50 hover:border-purple-300 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-colors ${
                          item.completed
                            ? 'bg-purple-600 border-purple-600 text-white'
                            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                        }`}
                      >
                        {item.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <span className="text-xs sm:text-sm font-medium">{item.text}</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeItem(catIdx, item.id);
                      }}
                      className="text-slate-300 hover:text-rose-500 p-1 rounded-lg transition-colors"
                      title="Delete item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
