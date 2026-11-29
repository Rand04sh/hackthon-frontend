export type PropertyKind = 'شقة' | 'بيت عربي' | 'مكتب' | 'أرض';
export type Property = {
  id: string; title: string; neighborhood: 'الزقزقانية' | 'الدعتور';
  kind: PropertyKind; price: string; purpose: 'إيجار' | 'بيع';
  bedrooms: number; area: number; image: string; imageAlt: string;
  note: string; featured?: boolean;
};
