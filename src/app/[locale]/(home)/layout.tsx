import { ScrollArea } from '@/components/ui/components/scroll-area';

import { Header } from './components/header';

export default async function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <ScrollArea orientation="vertical" className="h-screen">
      <Header />
      {children}
      {/* <Footer /> */}
      {/* <footer className="bg-primary/10 py-4 text-center text-base text-foreground">
        © ProductLens. All rights reserved.
      </footer> */}
    </ScrollArea>
  );
}
