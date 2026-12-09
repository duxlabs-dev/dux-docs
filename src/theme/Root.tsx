import React, { useEffect, useRef } from 'react';
import { useLocation } from '@docusaurus/router';

export default function Root({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const previousLocation = useRef(location);

  // The TOC highlighter tracks every `.anchor` heading, so drop the ones in inactive tabs.
  useEffect(() => {
    const sync = () => {
      let changed = false;
      document.querySelectorAll('[role="tabpanel"] :is(h2, h3)[id]').forEach((heading) => {
        const visible = !heading.closest('[role="tabpanel"][hidden]');
        if (heading.classList.contains('anchor') === visible) return;
        heading.classList.toggle('anchor', visible);
        changed = true;
      });
      if (changed) document.dispatchEvent(new Event('scroll'));
    };

    const observer = new MutationObserver(sync);
    observer.observe(document.body, { subtree: true, childList: true, attributeFilter: ['hidden'] });
    sync();
    return () => observer.disconnect();
  }, []);

  // A link to a heading inside an inactive tab (e.g. from the TOC) has to open that tab first.
  useEffect(() => {
    const previous = previousLocation.current;
    previousLocation.current = location;

    // Picking a tab rewrites only the query string; don't jump back to the old hash.
    const pickedTab =
      previous.pathname === location.pathname &&
      previous.hash === location.hash &&
      previous.search !== location.search;
    if (pickedTab || !location.hash) return;

    // Wait for tabs to remount after hydration.
    const timer = setTimeout(() => {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!target) return;

      let panel = target.closest<HTMLElement>('[role="tabpanel"]');
      let opened = false;

      while (panel) {
        const content = panel.parentElement;
        if (!content) break;

        if (panel.hidden) {
          const index = Array.from(content.children).indexOf(panel);
          content.parentElement
            ?.querySelector(':scope > [role="tablist"]')
            ?.querySelectorAll<HTMLElement>(':scope > [role="tab"]')
            [index]?.click();
          opened = true;
        }
        panel = content.closest<HTMLElement>('[role="tabpanel"]');
      }

      if (opened) setTimeout(() => target.scrollIntoView(), 50);
    }, 50);

    return () => clearTimeout(timer);
  }, [location]);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    const { pathname } = location;
    const isDocsPage = pathname.startsWith('/docs');
    const isBlogPage = pathname.startsWith('/blog');
    const isLandingPage = pathname === '/';

    const applyClass = () => {
      document.body.classList.remove('docs-page', 'landing-page', 'blog-page');

      if (isDocsPage) {
        document.body.classList.add('docs-page');
      } else if (isBlogPage) {
        document.body.classList.add('blog-page');
      } else if (isLandingPage) {
        document.body.classList.add('landing-page');
      }

      document.body.setAttribute('data-path', pathname);
    };

    applyClass();

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type !== 'attributes' || mutation.attributeName !== 'class') return;

        const body = document.body.classList;
        const needsReapply =
          (isDocsPage && !body.contains('docs-page')) ||
          (isBlogPage && !body.contains('blog-page')) ||
          (isLandingPage && !body.contains('landing-page'));

        if (needsReapply) applyClass();
      });
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => {
      observer.disconnect();
    };
  }, [location]);

  return <>{children}</>;
}
