import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../../components/common/ThemeToggle';
import { useTheme } from '../../app/theme';
import './auth.css';

type AuthShellProps = {
  children: ReactNode;
  asideTitle: string;
  asideText: string;
};

export default function AuthShell({ children, asideTitle, asideText }: AuthShellProps) {
  const { theme } = useTheme();

  return (
    <main className="auth-page">
      <section className="auth-form-panel">
        <header className="auth-header">
          <Link to="/" className="auth-brand" aria-label="شفاف - الرئيسية">
            <img src={theme === 'dark' ? '/brand/shafaf-dark-transparent.png' : '/brand/shafaf-light-transparent.png'} alt="" />
          </Link>
          <div className="auth-header-actions">
            <ThemeToggle />
            <Link to="/" className="auth-home-link">العودة للرئيسية</Link>
          </div>
        </header>
        <div className="auth-content">{children}</div>
      </section>
      <aside className="auth-aside">
        <span className="auth-aside-label">شفاف · عقارات اللاذقية</span>
        <div className="auth-aside-content">
          <span className="auth-aside-mark" aria-hidden="true">ش</span>
          <h2>{asideTitle}</h2>
          <p>{asideText}</p>
          <Link to="/" className="auth-aside-link">اكتشف العقارات <span aria-hidden="true">↙</span></Link>
        </div>
        <span className="auth-aside-location">اللاذقية، سوريا</span>
      </aside>
    </main>
  );
}
