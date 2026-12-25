import React from 'react';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {ButtonLink} from '@/components/ui/button';

type ScreenshotProps = {
  light: string;
  dark: string;
  alt: string;
  caption: string;
};

export function Screenshot({light, dark, alt, caption}: ScreenshotProps) {
  return (
    <figure className="mx-0 my-8 rounded-[28px] bg-surface-container p-3 text-center">
      <ThemedImage
        className="mx-auto block h-auto max-h-[54rem] w-full rounded-2xl object-contain"
        alt={alt}
        sources={{light: useBaseUrl(light), dark: useBaseUrl(dark)}}
      />
      <figcaption className="mt-3 mb-1 text-sm text-on-surface-variant">{caption}</figcaption>
    </figure>
  );
}

const RESOURCES = [
  {label: 'GitHub', href: 'https://github.com/duxlabs-dev/dux-shell'},
  {label: 'Documentation', href: '/docs/'},
  {label: 'Dux Files', href: '/docs/dfiles'},
  {label: 'Plugins & themes', href: '/plugins'},
  {label: 'Wallpapers', href: 'https://wallpaper.duxlabs.dev'},
  {label: 'Discord', href: 'https://discord.gg/ppWTpKmPgT'},
  {label: 'Support on Ko-fi', href: 'https://ko-fi.com/duxlabs'},
];

export function Resources() {
  return (
    <div className="my-6 flex flex-wrap gap-2">
      <ButtonLink variant="filled" href="/docs/getting-started">
        Get started with DMS
      </ButtonLink>
      {RESOURCES.map((link) => (
        <ButtonLink key={link.href} href={link.href}>
          {link.label}
        </ButtonLink>
      ))}
    </div>
  );
}

export function NiriThanks() {
  return (
    <div className="my-8 flex items-center gap-4 rounded-[28px] bg-surface-container p-6">
      <img className="size-12 shrink-0" src={useBaseUrl('/img/niri.svg')} alt="niri" width="48" height="48" loading="lazy" />
      <p className="m-0">
        Special thanks to <a href="https://github.com/YaLTeR">YaLTeR</a> and the{' '}
        <a href="https://github.com/niri-wm/niri">niri</a> community for their continued support and collaboration.
      </p>
    </div>
  );
}
