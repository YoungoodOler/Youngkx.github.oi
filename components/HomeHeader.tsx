'use client';

import { useEffect, useRef, useState } from 'react';
import HeaderNavigation from './HeaderNavigation';
import SiteBrand from './SiteBrand';

const homeSections = [
  { id: 'top', label: 'Home' },
  { id: 'interactive-cards', label: 'Cards' },
  { id: 'posts', label: 'Articles' },
  { id: 'topics', label: 'Topics' },
] as const;
type HomeSectionId = (typeof homeSections)[number]['id'];

export default function HomeHeader() {
  const [activeSection, setActiveSection] = useState<HomeSectionId>('top');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = homeSections.map(({ id }) => ({ id, element: document.getElementById(id) }));
    let frame = 0;
    let currentSection: HomeSectionId = 'top';

    const updateSection = () => {
      frame = 0;
      const readingLine = Math.max(100, window.innerHeight * 0.28);
      let nextSection: HomeSectionId = 'top';
      for (const { id, element } of sections) {
        if (element && element.getBoundingClientRect().top <= readingLine) nextSection = id;
      }
      if (nextSection !== currentSection) {
        currentSection = nextSection;
        setActiveSection(nextSection);
      }
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    };

    updateSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    const home = sections[0].element;
    if (home) observer.observe(home);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const menu = navRef.current;
    const label = menu?.querySelector<HTMLElement>('[aria-current="location"] > span');
    const link = label?.parentElement;
    if (!menu || !label || !link) return;

    const moveUnderline = () => {
      const x = link.offsetLeft + label.offsetLeft;
      const y = link.offsetTop + label.offsetTop + label.offsetHeight;
      menu.style.setProperty('--nav-underline-x', `${x}px`);
      menu.style.setProperty('--nav-underline-y', `${y}px`);
      menu.style.setProperty('--nav-underline-width', `${label.offsetWidth}px`);
    };

    moveUnderline();
    const observer = new ResizeObserver(moveUnderline);
    observer.observe(menu);
    observer.observe(label);
    return () => observer.disconnect();
  }, [activeSection]);

  return (
    <header className="nav shell">
      <SiteBrand href="#top" theme="dark" />
      <nav ref={navRef} className="nav-links" aria-label="主导航">
        {homeSections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined}>
            <span>{label}</span>
          </a>
        ))}
        <span className="home-nav-underline" aria-hidden="true" />
      </nav>
      <HeaderNavigation />
    </header>
  );
}
