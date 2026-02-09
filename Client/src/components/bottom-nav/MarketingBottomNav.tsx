'use client';

import {
  Home,
  Zap,
  CreditCard,
  LogIn,
  Rocket,
  BookOpen,
  Shield,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Features', href: '/features', icon: Zap },
  { label: 'Pricing', href: '/pricing', icon: CreditCard },
  { label: 'Sign In', href: '/login', icon: LogIn },
];

interface QuickAction {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const quickActions: QuickAction[] = [
  {
    label: 'Get Started',
    href: '/register',
    icon: Rocket,
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400',
  },
  {
    label: 'Try Demo',
    href: '/demo',
    icon: Zap,
    color: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400',
  },
  {
    label: 'Docs',
    href: '/docs',
    icon: BookOpen,
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400',
  },
  {
    label: 'Security',
    href: '/privacy',
    icon: Shield,
    color: 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-400',
  },
];

export default function MarketingBottomNav() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Overlay backdrop */}
      {sheetOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 md:hidden cursor-default"
          onClick={() => setSheetOpen(false)}
          aria-label="Close menu"
        />
      )}

      {/* Bottom sheet */}
      {sheetOpen && (
        <div className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl bg-white dark:bg-gray-800 shadow-2xl animate-slide-up max-h-[70vh] overflow-y-auto md:hidden">
          <div className="flex items-center justify-between px-6 pt-5 pb-3">
            <h3 className="text-lg font-semibold">Explore</h3>
            <button
              onClick={() => setSheetOpen(false)}
              className="rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 px-6 pb-8">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                onClick={() => setSheetOpen(false)}
                className="flex flex-col items-center gap-2 rounded-xl border p-4 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className={cn('rounded-lg p-2.5', action.color)}>
                  <action.icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium">{action.label}</span>
              </Link>
            ))}
          </div>
          <div className="pb-safe" />
        </div>
      )}

      {/* Bottom navigation bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t bg-white/95 backdrop-blur-sm dark:bg-gray-950/95 dark:border-gray-800 md:hidden">
        <div className="flex items-center justify-around px-2 pb-safe">
          {navItems.map((item, index) => {
            if (index === 2) {
              return (
                <div key="fab-and-pricing" className="contents">
                  {/* FAB */}
                  <button
                    onClick={() => setSheetOpen(true)}
                    className="relative -mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg active:scale-95 transition-transform"
                    aria-label="Explore"
                  >
                    <Rocket className="h-6 w-6" />
                  </button>
                  {/* Pricing tab */}
                  <Link
                    href={item.href}
                    className={cn(
                      'flex flex-1 flex-col items-center gap-0.5 py-2 text-xs transition-colors',
                      isActive(item.href)
                        ? 'text-primary font-medium'
                        : 'text-gray-500 dark:text-gray-400'
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                </div>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'flex flex-1 flex-col items-center gap-0.5 py-2 text-xs transition-colors',
                  isActive(item.href)
                    ? 'text-primary font-medium'
                    : 'text-gray-500 dark:text-gray-400'
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
