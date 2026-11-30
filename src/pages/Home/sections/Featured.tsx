import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAllProperties } from '../../../services/propertyStore';
import HomePropertyCard from './HomePropertyCard';

export default function Featured() {
  return (
    <section className="featured-section" id="featured">
      <div className="featured-head">
        <div>
          <span className="eyebrow">اختيارات من شفاف</span>
          <h2>أماكن ممكن<br /><em>تصير بيتك.</em></h2>
        </div>
        <Link to="/search" className="text-link">كل العقارات <ArrowLeft size={17} /></Link>
      </div>
      <div className="featured-viewport">
        <div className="featured-track">
          {getAllProperties()
            .filter((property) => property.status === 'active')
            .map((property, index) => (
            <HomePropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
      </div>
      <div className="featured-foot">
        <span>صور وتفاصيل العقارات بتظهر هون بعد ربط قاعدة البيانات.</span>
      </div>
    </section>
  );
}
