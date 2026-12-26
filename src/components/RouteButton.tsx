import type {ComponentProps} from 'react';
import Link from '@docusaurus/Link';
import {buttonBase, buttonVariants, type ButtonVariant} from '@/components/ui/button';
import {useRipple} from '@/hooks/ui/use-ripple';
import {cn} from '@/lib/utils';

interface RouteButtonProps extends ComponentProps<typeof Link> {
  variant?: ButtonVariant;
}

export function RouteButton({variant = 'tonal', className, ref, ...rest}: RouteButtonProps) {
  const ripple = useRipple<HTMLAnchorElement>({ref});
  return <Link ref={ripple} className={cn(buttonBase, buttonVariants[variant], className)} {...rest} />;
}

export const ctaButton = 'group h-14 rounded-[28px] px-6 text-base [&_svg]:size-6';
export const ctaArrow =
  'transition-transform duration-(--duration-fast-spatial) ease-(--ease-fast-spatial) group-hover:translate-x-1';
