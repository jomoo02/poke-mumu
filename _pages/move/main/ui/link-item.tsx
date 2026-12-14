import Link from 'next/link';

import { cn } from '@/_shared/lib/cn';
import { buttonVariants } from '@/_shared/ui/button';
import { ArrowRightIcon, ChevronRightIcon } from 'lucide-react';

interface LinkItemprops extends React.ComponentProps<typeof Link> {
  children: React.ReactNode;
  disabled?: boolean;
}

function LinkItem({
  href,
  children,
  disabled = false,
  className,
  ...props
}: LinkItemprops) {
  return (
    <Link
      href={href}
      className={cn(
        buttonVariants({ variant: 'ghost', size: 'lg' }),
        'w-full justify-between h-16 rounded-2xl bg-muted/50 ',
        disabled && 'opacity-50 pointer-events-none',
        className,
      )}
      // className={cn(
      //   'group/item flex w-full rounded-lg gap-1 bg-muted/50',
      //   'px-2 py-1  h-12 hover:bg-muted/50 dark:hover:bg-muted/70',
      //   'transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
      //   className,
      // )}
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

function LinkItemDescription({
  className,
  ...props
}: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        'line-clamp-2 text-left text-md font-normal text-foreground/70 [&>a:hover]:text-primary',
        className,
      )}
      {...props}
    />
  );
}

export { LinkItem, LinkItemTitle, LinkItemDescription };
