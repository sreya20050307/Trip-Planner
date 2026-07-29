import { ThemePreset } from '../types';

export interface ThemeConfig {
  id: ThemePreset;
  name: string;
  description: string;
  emoji: string;
  headerBg: string;
  bgClass: string;
  cardBg: string;
  accentGradient: string;
  accentText: string;
  primaryButton: string;
  badgeBg: string;
  badgeText: string;
}

export const THEME_CONFIGS: Record<ThemePreset, ThemeConfig> = {
  nord: {
    id: 'nord',
    name: 'Nordic Indigo',
    description: 'Clean Scandinavian precision & high-contrast slate blue',
    emoji: '❄️',
    headerBg: 'bg-white/85 dark:bg-slate-900/85',
    bgClass: 'bg-slate-50 dark:bg-slate-950',
    cardBg: 'bg-white dark:bg-slate-900',
    accentGradient: 'from-blue-600 to-indigo-600',
    accentText: 'text-blue-600 dark:text-blue-400',
    primaryButton: 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-blue-500/20',
    badgeBg: 'bg-blue-50 dark:bg-blue-950/80',
    badgeText: 'text-blue-600 dark:text-blue-400',
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset Wanderlust',
    description: 'Warm terracotta, golden amber & coral horizon glow',
    emoji: '🌅',
    headerBg: 'bg-amber-50/90 dark:bg-stone-900/90',
    bgClass: 'bg-amber-50/40 dark:bg-stone-950',
    cardBg: 'bg-white dark:bg-stone-900',
    accentGradient: 'from-amber-600 via-orange-500 to-rose-500',
    accentText: 'text-amber-600 dark:text-amber-400',
    primaryButton: 'bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white shadow-orange-500/20',
    badgeBg: 'bg-amber-100/80 dark:bg-amber-950/80',
    badgeText: 'text-amber-700 dark:text-amber-300',
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Expeditions',
    description: 'Lush botanical green, sage accent & outdoorsy slate',
    emoji: '🌿',
    headerBg: 'bg-emerald-50/90 dark:bg-zinc-900/90',
    bgClass: 'bg-emerald-50/30 dark:bg-zinc-950',
    cardBg: 'bg-white dark:bg-zinc-900',
    accentGradient: 'from-emerald-600 to-teal-600',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    primaryButton: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-emerald-500/20',
    badgeBg: 'bg-emerald-100/80 dark:bg-emerald-950/80',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
  },
  oceanic: {
    id: 'oceanic',
    name: 'Oceanic Horizon',
    description: 'Deep maritime cyan, azure waves & refreshing blue',
    emoji: '🌊',
    headerBg: 'bg-sky-50/90 dark:bg-slate-900/90',
    bgClass: 'bg-sky-50/30 dark:bg-slate-950',
    cardBg: 'bg-white dark:bg-slate-900',
    accentGradient: 'from-cyan-600 to-blue-600',
    accentText: 'text-cyan-600 dark:text-cyan-400',
    primaryButton: 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-cyan-500/20',
    badgeBg: 'bg-cyan-100/80 dark:bg-cyan-950/80',
    badgeText: 'text-cyan-700 dark:text-cyan-300',
  },
  cyber: {
    id: 'cyber',
    name: 'Cyber Luxe',
    description: 'Futuristic obsidian canvas with glowing violet accents',
    emoji: '✨',
    headerBg: 'bg-slate-900/90 dark:bg-slate-950/90',
    bgClass: 'bg-slate-950 dark:bg-slate-950',
    cardBg: 'bg-slate-900/90 dark:bg-slate-900/90',
    accentGradient: 'from-violet-600 via-purple-600 to-pink-600',
    accentText: 'text-violet-400 dark:text-violet-400',
    primaryButton: 'bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 hover:from-violet-700 hover:to-pink-700 text-white shadow-purple-500/30',
    badgeBg: 'bg-purple-950/80 dark:bg-purple-950/80',
    badgeText: 'text-purple-300 dark:text-purple-300',
  },
};
