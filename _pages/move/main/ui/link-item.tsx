import Link from 'next/link';

import { cn } from '@/_shared/lib/cn';

interface LinkItemprops extends React.ComponentProps<typeof Link> {
  children: React.ReactNode;
}

function LinkItem({ href, children, className, ...props }: LinkItemprops) {
  return (
    <Link
      href={href}
      className={cn(
        'group/item flex flex-col w-full px-5 py-4.5 border  gap-1',
        'border-transparent px-1 py-1 -mx-1 hover:underline underline-offset-2',
        // 'transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 hover:bg-muted',
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

function LinkItemTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        'line-clamp-1 flex w-fit items-center text-base leading-snug font-medium tracking-tight break-keep whitespace-pre-line',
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
