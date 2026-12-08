import { ComponentProps, ReactNode } from 'react';
import Link from 'next/link';

import { cn } from '@/_shared/lib/cn';

interface LinkItemprops extends ComponentProps<typeof Link> {
  children: ReactNode;
}

export default function LinkItem({
  href,
  children,
  className,
  ...props
}: LinkItemprops) {
  return (
    <Link
      href={href}
      className={cn(
        'hover:underline underline-offset-2 text-lg font-semibold',
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
