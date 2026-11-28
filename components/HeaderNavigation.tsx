'use client';

import { type ReactNode, useEffect, useId, useRef, useState } from 'react';
import ResourceNav from './ResourceNav';

export default function HeaderNavigation({ children }: { children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const closeFromOutside = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    };
    const closeFromKeyboard = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !buttonRef.current?.getClientRects().length) return;
      setOpen(false);
      buttonRef.current.focus();
    };

    document.addEventListener('pointerdown', closeFromOutside, { passive: true });
    document.addEventListener('keydown', closeFromKeyboard);
    return () => {
      document.removeEventListener('pointerdown', closeFromOutside);
      document.removeEventListener('keydown', closeFromKeyboard);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        className="menu"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label="切换菜单"
        aria-expanded={open}
        aria-controls={panelId}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <div
        ref={panelRef}
        id={panelId}
        className="header-nav-panel"
        data-open={open}
        onClick={(event) => {
          if (!open || !(event.target instanceof Element) || !event.target.closest('a')) return;
          if (buttonRef.current?.getClientRects().length) {
            buttonRef.current.focus({ preventScroll: true });
          }
          setOpen(false);
        }}
      >
        {children}
        <ResourceNav />
      </div>
    </>
  );
}
