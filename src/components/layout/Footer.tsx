import { Link } from 'react-router-dom';

export default function Footer(){return <footer className="footer"><div className="footer-top"><div><span className="eyebrow">المكان بيبلّش من هون</span><p>خلّي بحثك<br/>أقرب للبيت.</p></div><div className="footer-links"><a href="#home">الرئيسية</a><a href="#featured">العقارات</a><a href="#owners">أضف عقارك</a><Link to="/login">تسجيل الدخول</Link></div></div><div className="footer-word" aria-hidden="true">شفاف</div><div className="footer-bottom"><span>منصة شفاف للعقارات</span><span>اللاذقية، سوريا</span><a href="#home">للأعلى ↑</a></div></footer>}
