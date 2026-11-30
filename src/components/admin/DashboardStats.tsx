
import {
  Building2,
  CircleCheck,
  ShieldCheck,
  Clock3,
  Users,
  CalendarX,
  CircleX,
} from 'lucide-react';

import type { Property } from '../../types/property';

interface DashboardStatsProps {
  properties: Property[];
}

export default function DashboardStats({
  properties,
}: DashboardStatsProps) {
  const stats = [
    {
      label: 'إجمالي العقارات',
      value: properties.length,
      icon: Building2,
      color: 'text-primary',
      background: 'bg-primary/10',
      description: 'جميع الإعلانات العقارية',
    },
    {
      label: 'العقارات المتاحة',
      value: properties.filter(
        (property) => property.status === 'active'
      ).length,
      icon: CircleCheck,
      color: 'text-success',
      background: 'bg-success/10',
      description: 'الإعلانات النشطة حالياً',
    },
    {
      label: 'الإعلانات الموثقة',
      value: properties.filter(
        (property) => property.isVerified
      ).length,
      icon: ShieldCheck,
      color: 'text-secondary',
      background: 'bg-secondary/15',
      description: 'إعلانات تم توثيقها',
    },
    {
      label: 'بانتظار المراجعة',
      value: properties.filter(
        (property) => property.status === 'pending'
      ).length,
      icon: Clock3,
      color: 'text-warning',
      background: 'bg-warning/10',
      description: 'إعلانات تحتاج إلى المراجعة',
    },
    {
      label: 'المعلنون',
      value: new Set(
        properties.map((property) => property.owner.id)
      ).size,
      icon: Users,
      color: 'text-primary',
      background: 'bg-primary/10',
      description: 'أصحاب الإعلانات العقارية',
    },
    {
      label: 'الإعلانات المنتهية',
      value: properties.filter(
        (property) => property.status === 'expired'
      ).length,
      icon: CalendarX,
      color: 'text-error',
      background: 'bg-error/10',
      description: 'إعلانات انتهت صلاحيتها',
    },
    {
      label: 'الإعلانات المرفوضة',
      value: properties.filter(
        (property) => property.status === 'rejected'
      ).length,
      icon: CircleX,
      color: 'text-error',
      background: 'bg-error/10',
      description: 'بانتظار تعديل صاحب الإعلان',
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => {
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
