import type { Property } from '../types/property';

// بيانات تجريبية للعرض فقط — تُستبدل لاحقاً ببيانات API العقارات الفعلية.
export const mockProperties: Property[] = [
  { id:'p-01', title:'شقة بضوّ الصبح', neighborhood:'الزقزقانية', kind:'شقة', price:'—', purpose:'إيجار', bedrooms:2, area:115, image:'/home/apartment-01.jpg', imageAlt:'شقة مشرقة بإطلالة على المدينة', note:'مساحة مريحة وتوزيع عملي', featured:true },
  { id:'p-02', title:'بيت عربي بفناء داخلي', neighborhood:'الدعتور', kind:'بيت عربي', price:'—', purpose:'بيع', bedrooms:3, area:180, image:'/home/arab-house-01.jpg', imageAlt:'فناء بيت عربي بنباتات وأقواس', note:'تفاصيل معمارية دافئة', featured:true },
  { id:'p-03', title:'مساحة هادئة للعمل', neighborhood:'الزقزقانية', kind:'مكتب', price:'—', purpose:'إيجار', bedrooms:1, area:72, image:'/home/office-01.jpg', imageAlt:'مكتب واسع بإضاءة طبيعية', note:'مناسب لمكتب صغير', featured:true },
];
