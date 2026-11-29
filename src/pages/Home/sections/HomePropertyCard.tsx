import { ArrowUpLeft, BedDouble, Ruler } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Property } from '../../../types/property';

interface HomePropertyCardProps {
  property: Property;
  index: number;
}

export default function HomePropertyCard({ property, index }: HomePropertyCardProps) {
  const propertyKind = property.propertyType === 'student' ? 'سكن طلابي' : 'سكن عائلي';
  const purpose = property.listingType === 'rent' ? 'إيجار' : 'بيع';
  const formattedPrice = new Intl.NumberFormat('en-US').format(property.price);

  return (
    <article className={`property-card property-card--${index + 1}`}>
      <Link
        to={`/properties/${property.id}`}
        className="property-image"
        aria-label={`تفاصيل ${property.title}`}
      >
        <img className="cover-img" src={property.images[0]} alt={property.title} loading="lazy" />
        <span className="property-purpose">{purpose}</span>
        <span className="property-open"><ArrowUpLeft size={20} /></span>
      </Link>
      <div className="property-info">
        <div>
          <span className="property-neighborhood">{property.neighborhood} · {propertyKind}</span>
          <h3>{property.title}</h3>
        </div>
        <strong>{formattedPrice} ل.س</strong>
      </div>
      <div className="property-meta">
        <span><BedDouble size={16} />{property.bedrooms} غرف</span>
        <span><Ruler size={16} />{property.area} م²</span>
        <span>{property.listingType === 'rent' ? 'شهرياً' : 'السعر الإجمالي'}</span>
      </div>
    </article>
  );
}
