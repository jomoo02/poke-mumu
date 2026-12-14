import Link from 'next/link';

import { cn } from '@/_shared/lib/cn';
import { buttonVariants } from '@/_shared/ui/button';
import { ChevronRightIcon } from 'lucide-react';

interface LinkItemProps extends React.ComponentProps<typeof Link> {
  children: React.ReactNode;
  // 아직 만들지 않은 페이지: 흐리게 보이고 누르거나 Tab으로 갈 수 없다
  disabled?: boolean;
}

function LinkItem({
  href,
  children,
  disabled = false,
  className,
  ...props
}: LinkItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        buttonVariants({ variant: 'ghost', size: 'lg' }),
        'w-full justify-between h-16 rounded-2xl bg-muted/50 ',
        disabled && 'opacity-50 pointer-events-none',
        className,
      )}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      {...props}
    >
      {children}
      <ChevronRightIcon data-icon="inline-end" className="size-4.5" />
    </Link>
  );
}

function LinkItemTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        'line-clamp-1 flex w-fit items-center text-md leading-snug font-medium tracking-tight break-keep whitespace-pre-line',
        className,
      )}
      {...props}
    />
  );
}

export { LinkItem, LinkItemTitle };
