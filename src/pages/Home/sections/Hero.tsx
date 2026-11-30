import { ArrowDownLeft } from 'lucide-react';
import photo from '../../../assets/home/city-coast.jpg';
import HeroSearchBar from './HeroSearchBar';
import './hero-window.css';

export default function Hero() {
  return (
    <section className="hero-stage">
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">شفاف · عقارات اللاذقية</span>
          <h1>ورا كل<br /><em>شبّاك،</em> بيت</h1>
          <p>دوّر على بيت للإيجار أو للشرا،<br />بالمنطقة يلي بتناسبك.</p>
          <HeroSearchBar />
          <a href="#property-types" className="hero-scroll">اكتشف الحكاية <ArrowDownLeft size={17} /></a>
        </div>
        <div className="hero-visual">
          <div className="window-frame">
            <div className="window-sky">
              <img className="hero-window-photo" src={photo} alt="منظر جوي لمدينة اللاذقية والساحل" fetchPriority="high" />
            </div>
            {(['left', 'right'] as const).map((side) => (
              <div className={'shutter shutter--' + side} key={side} aria-hidden="true">
                <span className="window-sash-glass" />
                <span className="window-sash-handle" />
                <span className="window-hinge window-hinge--top" />
                <span className="window-hinge window-hinge--bottom" />
              </div>
            ))}
            <div className="window-sill" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <span>من تفاصيل الحيّ، لتفاصيل البيت</span>
        <span>اللاذقية · سوريا</span>
      </div>
    </section>
  );
}
