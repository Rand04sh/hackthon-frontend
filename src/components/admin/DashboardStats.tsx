
import {
  Building2,
  CircleCheck,
  ShieldCheck,
  Clock3,
  Users,
  CalendarX,
  CircleX,
} from 'lucide-react';

import type { AdminStats } from '../../services/propertyStore';

interface DashboardStatsProps {
  stats: AdminStats;
}

export default function DashboardStats({ stats }: DashboardStatsProps) {
  const cards = [
    {
      label: 'إجمالي العقارات',
      value: stats.totalProperties,
      icon: Building2,
      color: 'text-primary',
      background: 'bg-primary/10',
      description: 'جميع الإعلانات العقارية',
    },
    {
      label: 'العقارات المتاحة',
      value: stats.active,
      icon: CircleCheck,
      color: 'text-success',
      background: 'bg-success/10',
      description: 'الإعلانات النشطة حالياً',
    },
    {
      label: 'الإعلانات الموثقة',
      value: stats.verified,
      icon: ShieldCheck,
      color: 'text-secondary',
      background: 'bg-secondary/15',
      description: 'إعلانات تم توثيقها',
    },
    {
      label: 'بانتظار المراجعة',
      value: stats.pending,
      icon: Clock3,
      color: 'text-warning',
      background: 'bg-warning/10',
      description: 'إعلانات تحتاج إلى المراجعة',
    },
    {
      label: 'المعلنون',
      value: stats.owners,
      icon: Users,
      color: 'text-primary',
      background: 'bg-primary/10',
      description: 'أصحاب الإعلانات العقارية',
    },
    {
      label: 'الإعلانات المنتهية',
      value: stats.expired,
      icon: CalendarX,
      color: 'text-error',
      background: 'bg-error/10',
      description: 'إعلانات انتهت صلاحيتها',
    },
    {
      label: 'الإعلانات المرفوضة',
      value: stats.rejected,
      icon: CircleX,
      color: 'text-error',
      background: 'bg-error/10',
      description: 'بانتظار تعديل صاحب الإعلان',
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            key={stat.label}
            className="rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-5 flex items-center justify-between">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.background} ${stat.color}`}
              >
                <Icon size={24} />
              </div>

              <span className={`text-4xl font-extrabold ${stat.color}`}>
                {stat.value}
              </span>
            </div>

            <h3 className="text-base font-bold text-text">
              {stat.label}
            </h3>

            <p className="mt-2 text-xs text-muted">
              {stat.description}
            </p>
          </article>
        );
      })}
    </section>
  );
}
