import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';
import { useTheme } from '../../app/theme';
const links = [{label:'الرئيسية',href:'#home'},{label:'استكشف العقارات',href:'#featured'},{label:'أضف عقارك',href:'/signup?role=owner'},{label:'تسجيل الدخول',href:'/login'}];
export default function Navbar() {
  const { theme } = useTheme();
  const [solid,setSolid] = useState(false), [hidden,setHidden] = useState(false), [open,setOpen] = useState(false);
  useEffect(() => { let previous=window.scrollY; const onScroll=()=>{const y=window.scrollY;setSolid(y>36);setHidden(y>previous && y>150);previous=y;};window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll);},[]);
  return <header className={`navbar ${solid?'is-solid':''} ${hidden&&!open?'is-hidden':''}`}><div className="nav-inner">
    <Link to="/" className="brand" aria-label="شفاف - الرئيسية"><img src={theme === 'dark' ? '/brand/shafaf-dark-transparent.png' : '/brand/shafaf-light-transparent.png'} alt="" /></Link>
    <nav className={open?'nav-links is-open':'nav-links'}>{links.map(l=>l.href.startsWith('/')?<Link key={l.href} to={l.href} onClick={()=>setOpen(false)}>{l.label}</Link>:<a key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label}</a>)}</nav>
    <ThemeToggle />
    <Link className="nav-add" to="/signup?role=owner">أضف عقارك <span>↙</span></Link>
    <button className="menu-toggle" aria-label={open?'إغلاق القائمة':'فتح القائمة'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div></header>;
}
