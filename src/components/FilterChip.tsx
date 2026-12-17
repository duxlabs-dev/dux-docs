import type {ComponentProps} from 'react';
import {Check} from 'material-symbols/rounded';
import {useRipple} from '@/hooks/ui/use-ripple';
import {cn} from '@/lib/utils';

interface FilterChipProps extends ComponentProps<'button'> {
  selected?: boolean;
}

export function FilterChip({selected, className, children, ref, ...rest}: FilterChipProps) {
  const ripple = useRipple({ref});
  return (
    <button
      type="button"
      ref={ripple}
      aria-pressed={selected}
      className={cn(
        'inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-solid px-4 text-sm leading-5 font-medium focus-ring morph hover:state-layer-8 [&_svg]:size-[18px] [&_svg]:shrink-0',
        selected
          ? 'border-transparent bg-secondary-container pl-2 text-on-secondary-container'
          : 'border-outline-variant bg-transparent text-on-surface-variant',
        className,
      )}
      {...rest}
    >
      {selected && <Check aria-hidden="true" />}
      {children}
    </button>
  );
}
