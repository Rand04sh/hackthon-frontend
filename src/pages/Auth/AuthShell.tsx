import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './auth.css';

type AuthShellProps = {
  children: ReactNode;
  asideTitle: string;
  asideText: string;
};

export default function AuthShell({ children, asideTitle, asideText }: AuthShellProps) {
  return (
    <main className="auth-page">
      <section className="auth-form-panel">
        <header className="auth-header">
          <Link to="/" className="auth-brand" aria-label="شفاف - الرئيسية">
            <img src="/brand/shafaf-light-transparent.png" alt="" />
          </Link>
          <Link to="/" className="auth-home-link">العودة للرئيسية</Link>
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
