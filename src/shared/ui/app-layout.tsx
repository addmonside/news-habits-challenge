import { MaxWidthContainer } from "./kit/max-width-container";

function AppLayoutWrapper(props: { children: React.ReactNode }) {
  return <div className="relative min-h-screen flex flex-col" {...props} />;
}

function AppLayoutHeader({ children }: { children: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl">
      <MaxWidthContainer className="flex items-center gap-3 px-4 py-3 sm:px-6">
        {children}
      </MaxWidthContainer>
    </header>
  );
}

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  return <MaxWidthContainer className="flex-1">{children}</MaxWidthContainer>;
}

export const AppLayout = Object.assign(AppLayoutWrapper, {
  Header: AppLayoutHeader,
  Content: AppLayoutContent,
});
