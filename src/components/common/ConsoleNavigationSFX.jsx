import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  playCloseSound,
  playOpenSound,
  playScrollSound,
  preloadUiSounds,
  unlockUiSounds,
} from '../../utils/uiSounds';

// Part of "revert 2": Sidebar Up/Down arrow navigation + PS2 open/close & PS5 scroll SFX.
const SIDEBAR_ROUTES = ['/', '/games', '/movies', '/anime', '/music', '/notes', '/settings'];

const CLOSE_TEXT_RE =
  /^(close|cancel|back|hide|exit|minimize|clear all|revert|hide answer|hide board solution|hide all solutions)$/i;
const CLOSE_LABEL_RE = /\b(back|close|dismiss|cancel|minimize|hide|revert)\b/i;
const OPEN_LABEL_RE =
  /\b(open|add|new note|important|search|view|reveal|show answer|start|notes|pyqs|mcqs|test maker|portions|solver)\b/i;

function getCurrentRouteIndex(pathname) {
  if (!pathname || pathname === '/') return 0;
  const exact = SIDEBAR_ROUTES.indexOf(pathname);
  if (exact !== -1) return exact;
  if (pathname.startsWith('/notes')) return SIDEBAR_ROUTES.indexOf('/notes');
  return SIDEBAR_ROUTES.findIndex((r) => r !== '/' && pathname.startsWith(r));
}

function isEditableElement(el) {
  if (!el || el === document.body) return false;
  const tag = el.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (el.isContentEditable) return true;
  if (el.closest?.('[role="listbox"], [role="menu"], [data-custom-select-menu]')) return true;
  return false;
}

function countOpenOverlays() {
  const nodes = document.querySelectorAll('.fixed.inset-0.z-50, [role="dialog"]');
  let count = 0;
  for (const node of nodes) {
    if (node.closest?.('[data-opening-splash]')) continue;
    count++;
  }
  return count;
}

export default function ConsoleNavigationSFX() {
  const navigate = useNavigate();
  const location = useLocation();
  const pathnameRef = useRef(location.pathname);
  const overlayCountRef = useRef(0);
  const lastEventKindRef = useRef({ kind: '', time: 0 });
  const prevPathnameRef = useRef(location.pathname);

  useEffect(() => {
    pathnameRef.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    preloadUiSounds();
    overlayCountRef.current = countOpenOverlays();

    const markEvent = (kind) => {
      lastEventKindRef.current = { kind, time: performance.now() };
    };

    const recentlyTriggered = (kind, windowMs = 260) =>
      lastEventKindRef.current.kind === kind &&
      performance.now() - lastEventKindRef.current.time < windowMs;

    const handleFirstUnlock = () => {
      unlockUiSounds();
    };

    // ArrowUp / ArrowDown to switch sidebar tabs (Home, Games, Movies, Anime, Music, Notes, Settings)
    const handleKeyDown = (e) => {
      unlockUiSounds();

      if (e.key === 'Escape') {
        if (countOpenOverlays() > 0 && !recentlyTriggered('close')) {
          markEvent('close');
          playCloseSound();
        }
        return;
      }

      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      if (isEditableElement(document.activeElement) || isEditableElement(e.target)) return;
      if (document.querySelector('[data-opening-splash]')) return;
      if (countOpenOverlays() > 0) return;

      // Let expanded custom dropdowns consume arrow keys normally.
      if (document.querySelector('[aria-expanded="true"][role="combobox"]')) return;

      const curIdx = getCurrentRouteIndex(pathnameRef.current);
      const safeIdx = curIdx >= 0 ? curIdx : 0;
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const nextIdx = (safeIdx + step + SIDEBAR_ROUTES.length) % SIDEBAR_ROUTES.length;
      const targetRoute = SIDEBAR_ROUTES[nextIdx];

      e.preventDefault();
      playScrollSound();
      if (targetRoute !== pathnameRef.current) {
        navigate(targetRoute);
      }
    };

    // PS5 scroll sound when hovering sidebar nav buttons with a mouse/trackpad
    const handlePointerOver = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const navEl = e.target?.closest?.('[data-sidebar-nav-item]');
      if (!navEl) return;
      const fromEl = e.relatedTarget?.closest?.('[data-sidebar-nav-item]');
      if (fromEl === navEl) return;
      playScrollSound();
    };

    // PS2 open / close sounds on interactive elements
    const handleClick = (e) => {
      unlockUiSounds();
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      if (target.closest('[data-opening-splash]')) return;

      // 1) Sidebar link click
      const navLink = target.closest('[data-sidebar-nav-item]');
      if (navLink) {
        const dest = navLink.getAttribute('data-nav-to') || navLink.getAttribute('href') || '';
        const current = pathnameRef.current;
        if (dest && dest !== current && !(dest === '/notes' && current.startsWith('/notes'))) {
          markEvent('open');
          playOpenSound();
        }
        return;
      }

      // 2) Modal backdrop click closes modal
      if (
        target.classList?.contains('fixed') &&
        target.classList?.contains('inset-0') &&
        !target.closest('[data-opening-splash]') &&
        countOpenOverlays() > 0
      ) {
        markEvent('close');
        playCloseSound();
        return;
      }

      const explicit = target.closest('[data-sfx]');
      if (explicit) {
        const mode = explicit.getAttribute('data-sfx');
        if (mode === 'none') return;
        if (mode === 'close') {
          markEvent('close');
          playCloseSound();
        } else if (mode === 'open') {
          markEvent('open');
          playOpenSound();
        } else if (mode === 'scroll') {
          playScrollSound();
        }
        return;
      }

      const btn = target.closest('button, a, [role="button"]');
      if (!btn || btn.disabled) return;
      if (btn.closest('input, textarea, select')) return;

      const label = (
        btn.getAttribute('title') ||
        btn.getAttribute('aria-label') ||
        ''
      ).trim();
      const text = (btn.textContent || '').replace(/\s+/g, ' ').trim();

      // Close / Back / Revert / Collapse buttons (including icon-only X buttons inside modals)
      const isModalCloseBtn =
        btn.closest('.fixed.inset-0.z-50') &&
        !text &&
        btn.querySelector('svg.lucide-x');
      if (
        isModalCloseBtn ||
        btn.querySelector('svg.lucide-arrow-left') ||
        btn.querySelector('svg.lucide-chevron-up') ||
        CLOSE_LABEL_RE.test(label) ||
        CLOSE_TEXT_RE.test(text)
      ) {
        markEvent('close');
        playCloseSound();
        return;
      }

      // Open / Launch / Expand / Add / Chapter & Subchapter cards
      if (
        OPEN_LABEL_RE.test(label) ||
        OPEN_LABEL_RE.test(text.slice(0, 40)) ||
        btn.querySelector(
          'svg.lucide-plus, svg.lucide-chevron-down, svg.lucide-chevron-right, svg.lucide-arrow-right, svg.lucide-external-link'
        )
      ) {
        if (!recentlyTriggered('close')) {
          markEvent('open');
          playOpenSound();
        }
      }
    };

    // Browser back/forward button triggers close/revert sound
    const handlePopState = () => {
      if (!recentlyTriggered('close')) {
        markEvent('close');
        playCloseSound();
      }
    };

    // Observe modal / drawer mounts & unmounts so EVERY dialog plays open/close cleanly
    const observer = new MutationObserver(() => {
      const nextCount = countOpenOverlays();
      const prevCount = overlayCountRef.current;
      overlayCountRef.current = nextCount;
      if (nextCount > prevCount && !recentlyTriggered('open')) {
        markEvent('open');
        playOpenSound();
      } else if (nextCount < prevCount && !recentlyTriggered('close')) {
        markEvent('close');
        playCloseSound();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('pointerdown', handleFirstUnlock, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.addEventListener('click', handleClick, true);
    window.addEventListener('popstate', handlePopState);

    return () => {
      observer.disconnect();
      window.removeEventListener('pointerdown', handleFirstUnlock);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [navigate]);

  // Open sound when drilling deeper into subjects/chapters/subchapters; close sound when backing out
  useEffect(() => {
    const prev = prevPathnameRef.current;
    const curr = location.pathname;
    prevPathnameRef.current = curr;
    if (performance.now() - lastEventKindRef.current.time <= 260) return;

    if (prev.startsWith('/notes/') && curr.startsWith('/notes') && curr.length < prev.length) {
      lastEventKindRef.current = { kind: 'close', time: performance.now() };
      playCloseSound();
    } else if (prev.startsWith('/notes') && curr.startsWith('/notes/') && curr.length > prev.length) {
      lastEventKindRef.current = { kind: 'open', time: performance.now() };
      playOpenSound();
    }
  }, [location.pathname]);

  return null;
}
