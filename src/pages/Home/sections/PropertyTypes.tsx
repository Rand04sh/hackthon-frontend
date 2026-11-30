import { useState } from 'react';
import blueLivingRoom from '../../../assets/properties/blue-living-room.jpg';
import modernLivingRoom from '../../../assets/properties/modern-living-room.jpg';

const types = [
  {
    name: 'سكن طلابي',
    number: '01',
    desc: 'سكن عملي وقريب من احتياجاتك',
    tone: 'student',
    photo: blueLivingRoom,
  },
  {
    name: 'سكن عائلي',
    number: '02',
    desc: 'مساحة مريحة تناسب العائلة',
    tone: 'family',
    photo: modernLivingRoom,
  },
];

export default function PropertyTypes() {
  const [active, setActive] = useState(0);
  const selectedType = types[active];

  return (
    <section className="types-section" id="property-types">
      <div className="section-heading">
        <span className="eyebrow">اختار شكل المكان</span>
        <p className="section-aside">كل نوع إله حكاية،<br />وكل حكاية إلها مكان.</p>
      </div>
      <div className="types-layout">
        <div className="type-list">
          {types.map((type, index) => (
            <button
              key={type.name}
              className={`type-row ${active === index ? 'active' : ''}`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
            >
              <span className="type-number">{type.number}</span>
              <span className="type-name">{type.name}</span>
              <span className="type-desc">{type.desc}</span>
              <span className="type-arrow">↙</span>
              <span
                className={`mobile-type-thumb thumb-${type.tone}`}
                style={{ backgroundImage: `url("${type.photo}")`, backgroundSize: 'cover' }}
              />
            </button>
          ))}
        </div>
        <div className={`type-art art-${selectedType.tone}`} aria-hidden="true">
          <div className="art-arch">
            <div className="art-scene">
              <img className="cover-img" src={selectedType.photo} alt="" />
            </div>
          </div>
          <span className="art-label">{selectedType.name} — {selectedType.number}</span>
        </div>
      </div>
    </section>
  );
}
