import { ArrowLeft } from 'lucide-react';
import { mockProperties } from '../../../services/mockProperties';
import PropertyCard from '../../../components/property/PropertyCard';
export default function Featured(){return <section className="featured-section" id="featured"><div className="featured-head"><div><span className="eyebrow">اختيارات من شفاف</span><h2>أماكن ممكن<br/><em>تصير بيتك.</em></h2></div><a href="/properties" className="text-link">كل العقارات <ArrowLeft size={17}/></a></div><div className="featured-viewport"><div className="featured-track">{mockProperties.map((p,i)=><PropertyCard key={p.id} property={p} index={i}/>)}</div></div><div className="featured-foot"><span>صور وتفاصيل العقارات بتظهر هون بعد ربط قاعدة البيانات.</span><span>اسحب لتكتشف ←</span></div></section>}
