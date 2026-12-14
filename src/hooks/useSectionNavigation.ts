import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const SECTION_TO_NAV_MAP: Record<string, string> = {
  hero: 'hero',
  about: 'about',
  skills: 'about',
  projects: 'projects',
  experience: 'experience',
  achievements: 'experience',
  education: 'experience',
  contact: 'contact',
};

const TRACKED_SECTION_IDS = Object.keys(SECTION_TO_NAV_MAP);

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function useSectionNavigation() {
  const [observedNavId, setObservedNavId] = useState('hero');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';
  const isProjectPage = location.pathname.startsWith('/projects/');

  const isProgrammaticScrollRef = useRef(false);
  const scrollTargetRef = useRef<{ id: string; startedAt: number } | null>(null);
  const scrollUnlockTimerRef = useRef<number | null>(null);
  const pendingScrollRafRef = useRef<number | null>(null);
  const observerEdgeRafRef = useRef<number | null>(null);
  const internalHashRef = useRef<string | null>(null);

  const releaseScrollLock = useCallback(() => {
    isProgrammaticScrollRef.current = false;
    scrollTargetRef.current = null;
    if (scrollUnlockTimerRef.current !== null) {
      window.clearTimeout(scrollUnlockTimerRef.current);
      scrollUnlockTimerRef.current = null;
    }
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (pendingScrollRafRef.current !== null) {
        window.cancelAnimationFrame(pendingScrollRafRef.current);
        pendingScrollRafRef.current = null;
      }

      const reduced = prefersReducedMotion();
      const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';

      if (scrollUnlockTimerRef.current !== null) {
        window.clearTimeout(scrollUnlockTimerRef.current);
      }

      isProgrammaticScrollRef.current = true;
      scrollTargetRef.current = { id: sectionId, startedAt: Date.now() };

      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior });
      } else {
        const element = document.getElementById(sectionId);
        if (element) {
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = Math.max(0, elementPosition + window.scrollY - 24);
          window.scrollTo({ top: offsetPosition, behavior });
        }
      }

      scrollUnlockTimerRef.current = window.setTimeout(
        releaseScrollLock,
        reduced ? 80 : 750
      );
    },
    [releaseScrollLock]
  );

  // Release programmatic scroll lock early if user manually scrolls or uses scrollend
  useEffect(() => {
    const handleUserScrollInput = () => {
      if (isProgrammaticScrollRef.current) {
        releaseScrollLock();
      }
    };

    const handleScrollEnd = () => {
      if (isProgrammaticScrollRef.current) {
        releaseScrollLock();
      }
    };

    window.addEventListener('wheel', handleUserScrollInput, { passive: true });
    window.addEventListener('touchstart', handleUserScrollInput, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleUserScrollInput);
      window.removeEventListener('touchstart', handleUserScrollInput);
      window.removeEventListener('scrollend', handleScrollEnd);
    };
  }, [releaseScrollLock]);

  // IntersectionObserver + viewport-edge active section tracking
  useEffect(() => {
    if (!isHomePage) return;

    const intersectingSet = new Set<string>();

    const resolveActiveSection = () => {
      if (isProgrammaticScrollRef.current) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 48) {
        setObservedNavId('hero');
        return;
      }

      if (viewportHeight + scrollY >= docHeight - 48) {
        setObservedNavId('contact');
        return;
      }

      const anchorY = viewportHeight * 0.25;
      let bestId: string | null = null;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const id of intersectingSet) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const distance =
          rect.top <= anchorY && rect.bottom >= anchorY
            ? 0
            : Math.min(Math.abs(rect.top - anchorY), Math.abs(rect.bottom - anchorY));

        if (distance < bestDistance) {
          bestDistance = distance;
          bestId = id;
        }
      }

      if (!bestId) {
        for (let i = TRACKED_SECTION_IDS.length - 1; i >= 0; i--) {
          const id = TRACKED_SECTION_IDS[i];
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= viewportHeight * 0.4) {
            bestId = id;
            break;
          }
        }
      }

      if (bestId) {
        setObservedNavId(SECTION_TO_NAV_MAP[bestId] ?? 'hero');
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      const handleFallbackScroll = () => {
        if (observerEdgeRafRef.current !== null) return;
        observerEdgeRafRef.current = window.requestAnimationFrame(() => {
          observerEdgeRafRef.current = null;
          resolveActiveSection();
        });
      };
      window.addEventListener('scroll', handleFallbackScroll, { passive: true });
      resolveActiveSection();
      return () => {
        window.removeEventListener('scroll', handleFallbackScroll);
        if (observerEdgeRafRef.current !== null) {
          window.cancelAnimationFrame(observerEdgeRafRef.current);
          observerEdgeRafRef.current = null;
        }
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (!id) continue;
          if (entry.isIntersecting) {
            intersectingSet.add(id);
          } else {
            intersectingSet.delete(id);
          }
        }
        resolveActiveSection();
      },
      {
        rootMargin: '-12% 0px -45% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    for (const id of TRACKED_SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    const handleScrollEdgeCheck = () => {
      if (observerEdgeRafRef.current !== null) return;
      observerEdgeRafRef.current = window.requestAnimationFrame(() => {
        observerEdgeRafRef.current = null;
        resolveActiveSection();
      });
    };

    window.addEventListener('scroll', handleScrollEdgeCheck, { passive: true });
    resolveActiveSection();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollEdgeCheck);
      if (observerEdgeRafRef.current !== null) {
        window.cancelAnimationFrame(observerEdgeRafRef.current);
        observerEdgeRafRef.current = null;
      }
    };
  }, [isHomePage]);

  // Handle external hash navigation (browser Back/Forward or navigating from /projects/:slug)
  useEffect(() => {
    if (!isHomePage) return;

    if (internalHashRef.current !== null && internalHashRef.current === location.hash) {
      internalHashRef.current = null;
      return;
    }
    internalHashRef.current = null;

    const targetId = location.hash ? location.hash.replace('#', '') : 'hero';
    const mappedNav = SECTION_TO_NAV_MAP[targetId];

    // On initial mount at `/` without a hash while already at top, avoid redundant scrollTo
    if (!location.hash && window.scrollY === 0) {
      return;
    }

    let attempts = 0;
    const tryScroll = () => {
      if (targetId === 'hero') {
        if (mappedNav) setObservedNavId(mappedNav);
        scrollToSection('hero');
        return;
      }

      const element = document.getElementById(targetId);
      if (element) {
        if (mappedNav) setObservedNavId(mappedNav);
        scrollToSection(targetId);
      } else if (attempts < 10) {
        attempts += 1;
        pendingScrollRafRef.current = window.requestAnimationFrame(tryScroll);
      }
    };

    pendingScrollRafRef.current = window.requestAnimationFrame(tryScroll);

    return () => {
      if (pendingScrollRafRef.current !== null) {
        window.cancelAnimationFrame(pendingScrollRafRef.current);
        pendingScrollRafRef.current = null;
      }
    };
  }, [isHomePage, location.hash, scrollToSection]);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      // Rapid repeated click guard on the same active target
      if (
        isProgrammaticScrollRef.current &&
        scrollTargetRef.current?.id === sectionId &&
        Date.now() - scrollTargetRef.current.startedAt < 350
      ) {
        return;
      }

      if (!isHomePage) {
        navigate(sectionId === 'hero' ? '/' : `/#${sectionId}`);
        return;
      }

      const targetHash = sectionId === 'hero' ? '' : `#${sectionId}`;
      setObservedNavId(SECTION_TO_NAV_MAP[sectionId] ?? 'hero');

      if (location.hash !== targetHash) {
        internalHashRef.current = targetHash;
        navigate(sectionId === 'hero' ? '/' : `/#${sectionId}`);
      }

      scrollToSection(sectionId);
    },
    [isHomePage, location.hash, navigate, scrollToSection]
  );

  const activeNavId = isProjectPage
    ? 'projects'
    : isHomePage
      ? observedNavId
      : '';

  return {
    activeNavId,
    navigateToSection,
  };
}
