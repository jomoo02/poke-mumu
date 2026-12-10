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
        // '2xl:max-w-370',
        // 'md:max-w-[calc(100vw-240px)] lg:max-w-[calc(94vw-240px)] w-full',
        // 'max-w-[calc(90rem+8.75vw)] px-4 sm:px-6 md:px-[4.375vw] pt-4 pb-12 mx-auto',
        // 'sm:max-w-[calc(90rem-240px)] px-4 sm:px-5 w-375',
        'max-w-318 py-8 lg:py-10 px-4 sm:px-6',
        // 'px-4 sm:px-6 ',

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
        'break-keep text-pretty text-foreground/70 ',
        'max-w-[80%]',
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
