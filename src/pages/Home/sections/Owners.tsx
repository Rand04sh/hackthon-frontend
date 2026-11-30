import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { homeImage } from '../../../utils/homeImage';

const beachPhoto = homeImage('latakia-beach') ?? homeImage('hero-window');

export default function Owners() {
  const [evening, setEvening] = useState(false);

  useEffect(() => {
    const section = document.querySelector('.owners-section');
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      setEvening(entry.intersectionRatio > 0.48);
    }, { threshold: [0.2, 0.48, 0.8] });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`owners-section ${evening ? 'is-evening' : ''}`} id="owners">
      <div className="owners-sky" aria-hidden="true">
        {beachPhoto && <img className="owners-photo" src={beachPhoto} alt="" loading="lazy" />}
      </div>
      <div className="owners-copy">
        <span className="eyebrow">لأصحاب العقارات</span>
        <h2>عندك بيت<br /><em>فاضي؟</em></h2>
        <p>خلّي تفاصيله توصل للي عم يفتّش عليه.<br />أضف عقارك وخلي البداية علينا.</p>
        <Link to="/signup?role=owner" className="button button--primary">أضف عقارك <ArrowLeft size={18} /></Link>
      </div>
      <div className="owners-note">
        <span>كل بيت إله حدا ناطر يلاقيه.</span>
        <span>
          صورة الشاطئ: <a href="https://commons.wikimedia.org/wiki/File:Beach_Latakia_3.jpg" target="_blank" rel="noreferrer">Ahmad Ahmad / Wikimedia Commons</a>
          {' · '}
          <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>
          {' · مقتصّة'}
        </span>
      </div>
    </section>
  );
}
