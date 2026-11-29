import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Hero from './sections/Hero';
import PropertyTypes from './sections/PropertyTypes';
import Featured from './sections/Featured';
import HowItWorks from './sections/HowItWorks';
import Owners from './sections/Owners';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { useHomeMotion } from '../../hooks/useHomeMotion';
export default function HomePage(){useSmoothScroll();useHomeMotion();return <div className="home-page"><Navbar/><main><Hero/><PropertyTypes/><Featured/><HowItWorks/><Owners/></main><Footer/></div>}
