import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getActiveProperties } from '../../../services/propertyStore';
import type { Property } from '../../../types/property';
import HomePropertyCard from './HomePropertyCard';
import './featured-motion.css';

export default function Featured() {
  const track = useRef<HTMLDivElement>(null);
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    let active = true;
    getActiveProperties(12)
      .then((result) => {
        if (active) setProperties(result);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const grid = track.current;
    if (!grid || !('IntersectionObserver' in window)) return;

    const cards = [...grid.querySelectorAll<HTMLElement>('.property-card')];
    const observer = new IntersectionObserver((entries) => {
      const entering = entries.filter((entry) => entry.isIntersecting);
      for (const [index, entry] of entering.entries()) {
        const card = entry.target as HTMLElement;
        card.style.setProperty('--featured-delay', String(Math.min(index, 5) * 105) + 'ms');
        card.dataset.featuredMotion = 'visible';
        observer.unobserve(card);
      }
    }, { threshold: .16 });

    for (const card of cards) {
      card.dataset.featuredMotion = 'pending';
      observer.observe(card);
    }

    return () => {
      observer.disconnect();
      for (const card of cards) {
        delete card.dataset.featuredMotion;
        card.style.removeProperty('--featured-delay');
      }
    };
  }, []);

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
        <div className="featured-track" ref={track}>
          {properties.map((property, index) => (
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
