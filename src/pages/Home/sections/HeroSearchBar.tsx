import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import type { ListingType, PropertyType } from '../../../types/property';

export default function HeroSearchBar() {
  const navigate = useNavigate();
  const [neighborhood, setNeighborhood] = useState('all');
  const [propertyType, setPropertyType] = useState<PropertyType | 'all'>('all');
  const [listingType, setListingType] = useState<ListingType | 'all'>('all');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();

    if (neighborhood !== 'all') params.set('neighborhood', neighborhood);
    if (propertyType !== 'all') params.set('propertyType', propertyType);
    if (listingType !== 'all') params.set('listingType', listingType);

    const query = params.toString();
    navigate(query ? `/search?${query}` : '/search');
  }

  return (
    <form className="search-panel" onSubmit={handleSubmit}>
      <label className="search-field">
        <span>المنطقة</span>
        <select value={neighborhood} onChange={(event) => setNeighborhood(event.target.value)}>
          <option value="all">كل المناطق</option>
          <option value="الزقزقانية">الزقزقانية</option>
          <option value="الدعتور">الدعتور</option>
        </select>
        <ChevronDown size={16} />
      </label>
      <label className="search-field">
        <span>نوع العقار</span>
        <select
          value={propertyType}
          onChange={(event) => {
            const value = event.target.value;
            setPropertyType(value === 'student' || value === 'family' ? value : 'all');
          }}
        >
          <option value="all">كل العقارات</option>
          <option value="student">سكن طلابي</option>
          <option value="family">سكن عائلي</option>
        </select>
        <ChevronDown size={16} />
      </label>
      <label className="search-field">
        <span>الغرض</span>
        <select
          value={listingType}
          onChange={(event) => {
            const value = event.target.value;
            setListingType(value === 'rent' || value === 'sale' ? value : 'all');
          }}
        >
          <option value="all">إيجار أو بيع</option>
          <option value="rent">إيجار</option>
          <option value="sale">بيع</option>
        </select>
        <ChevronDown size={16} />
      </label>
      <button className="search-submit" type="submit">
        <Search size={18} />
        <span>دوّر</span>
      </button>
    </form>
  );
}
