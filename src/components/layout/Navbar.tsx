import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';
import { useTheme } from '../../app/theme';
import { getSession } from '../../services/propertyStore';

export default function Navbar() {
  const { theme } = useTheme();
  const session = getSession();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 36);
      setHidden(y > previous && y > 150);
      previous = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'الرئيسية', href: '#home' },
    { label: 'استكشف العقارات', href: '/search' },
    { label: session ? 'حسابي' : 'تسجيل الدخول', href: session ? '/account' : '/login' },
  ];

  return (
    <header className={`navbar ${solid ? 'is-solid' : ''} ${hidden && !open ? 'is-hidden' : ''}`}>
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="شفاف - الرئيسية">
          <img
            src={theme === 'dark' ? '/brand/shafaf-dark-transparent.png' : '/brand/shafaf-light-transparent.png'}
            alt=""
          />
        </Link>
        <nav className={open ? 'nav-links is-open' : 'nav-links'}>
          {links.map(({ label, href }) => href.startsWith('/')
            ? <Link key={href} to={href} onClick={() => setOpen(false)}>{label}</Link>
            : <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <Link className="nav-add" to={session?.role === 'owner' ? '/add-property' : session ? '/account' : '/signup?role=owner'} onClick={() => setOpen(false)}>
            أضف عقارك <span aria-hidden="true">↙</span>
          </Link>
        </nav>
        <ThemeToggle />
        <button
          className="menu-toggle"
          aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
