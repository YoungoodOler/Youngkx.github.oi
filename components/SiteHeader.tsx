'use client';

import Link from 'next/link';
import HeaderNavigation from './HeaderNavigation';
import { useSiteExperience } from './SiteExperience';
import SiteBrand from './SiteBrand';

export default function SiteHeader() {
  const { theme, toggleTheme } = useSiteExperience();

  return (
    <header className="nav shell inner-header">
      <SiteBrand href="/#top" theme={theme} />
      <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="切换主题">
        <span className="theme-icon" aria-hidden="true">
          {theme === 'dark' ? '☼' : '◐'}
        </span>
        <span className="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
      </button>
      <HeaderNavigation>
        <nav className="nav-links" aria-label="主导航">
          <Link href="/#top">
            <span className="nav-link-label">Home</span>
          </Link>
        </nav>
      </HeaderNavigation>
    </header>
  );
}
