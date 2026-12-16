import { cn } from '@/_shared/lib/cn';

function PageLayoutContainer({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="page-layout-container"
      className={cn(
        'mx-auto w-full min-h-svh flex flex-col gap-6',
        // 좌우 여백은 화면 폭의 4.375% (375에서 16px, 1280에서 56px), 본문 최대 폭 1440px(90rem) + 좌우 여백
        // 'pt-8 lg:pt-10 px-[4.375vw] max-w-[calc(90rem+4.375vw*2)]',
        'max-w-368 xl:w-[calc(100%-48px)] px-4 sm:px-6 xl:px-7 pt-5.5',
        'pb-20',
        className,
      )}
      {...props}
    ></div>
  );
}

function PageLayoutHeader({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="page-layout-header"
      className={cn('flex flex-col gap-3', className)}
      {...props}
    />
  );
}

function PageLayoutHeaderTitle({
  className,
  ...props
}: React.ComponentProps<'h1'>) {
  return (
    <h1
      className={cn(
        'text-2xl font-bold tracking-tight text-balance break-keep whitespace-pre-line',
        className,
      )}
      {...props}
    />
  );
}

function PageLayoutHeaderDescription({
  className,
  ...props
}: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="page-layout-header-description"
      className={cn(
        'break-keep text-foreground/70 max-w-[95%]',
        'sm:text-balance md:max-w-[85%]',
        className,
      )}
      {...props}
    />
  );
}

function PageLayoutSection({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="page-layout-section"
      className={cn('flex flex-col gap-y-6 mt-6', className)}
      {...props}
    />
  );
}

function PageLayoutSectionTitle({
  className,
  ...props
}: React.ComponentProps<'h2'>) {
  return (
    <h2
      data-slot="page-layout-section"
      className={cn(
        'text-xl font-semibold tracking-wide break-keep',
        className,
      )}
      {...props}
    />
  );
}

function PageLayoutSectionDescription({
  className,
  ...props
}: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="page-layout-header-description"
      className={cn(
        'break-keep text-pretty text-foreground/70',
        'max-w-[80%]',
        className,
      )}
      {...props}
    />
  );
}

export {
  PageLayoutContainer,
  PageLayoutHeader,
  PageLayoutHeaderDescription,
  PageLayoutHeaderTitle,
  PageLayoutSection,
  PageLayoutSectionTitle,
  PageLayoutSectionDescription,
};
