import { useEffect, useState } from 'react';
import blueLivingRoom from '../../../assets/properties/blue-living-room.jpg';
import neighborhoodView from '../../../assets/properties/neighborhood-view.jpg';
import unfurnishedRoom from '../../../assets/properties/unfurnished-room.jpg';

const steps = [
  { n: '01', title: 'دوّر', text: 'حدّد المنطقة ونوع العقار، أو اكتب شو عم تدور عليه بطريقتك.', label: 'البحث بيبلّش من احتياجك' },
  { n: '02', title: 'عاين', text: 'شوف الصور والتفاصيل الأساسية، وخد فكرة أوضح قبل ما تزور المكان.', label: 'التفاصيل بتفرق' },
  { n: '03', title: 'تواصل', text: 'لما تلاقي المكان المناسب، انتقل للخطوة الأهم: التواصل والمعاينة.', label: 'القرار إلك' },
];

const photos = [
  neighborhoodView,
  unfurnishedRoom,
  blueLivingRoom,
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.step-item'));
    if (!nodes.length) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const index = nodes.indexOf(visible.target as HTMLElement);
      if (index >= 0) setActive(index);
    }, { rootMargin: '-49% 0px -49% 0px', threshold: 0 });

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="how-section">
      <div className="how-intro">
        <span className="eyebrow">خطوات واضحة</span>
        <h2>من أول بحث،<br /><em>لأول مفتاح.</em></h2>
        <p>خلّينا نسهّل عليك الطريق للمكان المناسب.</p>
      </div>
      <div className="how-content">
        <div className="how-visual">
          <div className={`how-illustration how-scene-${active}`}>
            <img className="cover-img how-photo" src={photos[active]} alt="" />
          </div>
          <span className="how-caption">{steps[active].label}</span>
        </div>
        <div className="steps-list">
          {steps.map((step, index) => (
            <button
              className={`step-item ${active === index ? 'is-active' : ''}`}
              key={step.n}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className="step-n">{step.n}</span>
              <span className="step-body">
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </span>
              <span className="step-plus">{active === index ? '−' : '+'}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
