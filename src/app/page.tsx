import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Compass, Target, MessageSquareHeart } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <Compass className="h-6 w-6 text-primary" />
          <span className="sr-only">1-on-1 Compass</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="/dashboard"
            className="text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            <Button>Get Started</Button>
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-background to-secondary">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Navigate Your Growth with 1-on-1 Compass
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    A streamlined platform for meaningful 1-on-1s, transparent goal tracking, and collaborative success.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link
                    href="/dashboard"
                    prefetch={false}
                  >
                    <Button size="lg" className="gap-2">
                      Start Your Journey
                      <ArrowRight />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative hidden lg:block">
                 <div className="absolute top-[-4rem] right-[-2rem] w-72 h-72 bg-primary/20 rounded-full filter blur-3xl opacity-50 animate-blob"></div>
                 <div className="absolute top-[-1rem] left-[4rem] w-72 h-72 bg-accent/20 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
                 <img
                    src="https://placehold.co/600x400.png"
                    data-ai-hint="team collaboration"
                    width="600"
                    height="400"
                    alt="Hero"
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square shadow-2xl"
                  />
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Focus on What Matters</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our core features are designed to eliminate noise and empower productive, growth-oriented conversations.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <div className="grid gap-2 p-6 rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow">
                <Target className="w-10 h-10 text-primary" />
                <h3 className="text-lg font-bold font-headline">Goal & KPI Management</h3>
                <p className="text-sm text-muted-foreground">
                  Set, track, and manage individual and team goals with clear KPIs. Visualize progress and stay aligned.
                </p>
              </div>
              <div className="grid gap-2 p-6 rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow">
                <MessageSquareHeart className="w-10 h-10 text-primary" />
                <h3 className="text-lg font-bold font-headline">1-on-1 Records</h3>
                <p className="text-sm text-muted-foreground">
                  Document conversations, link them to goals, and maintain a searchable history of your discussions.
                </p>
              </div>
              <div className="grid gap-2 p-6 rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow">
                <Compass className="w-10 h-10 text-primary" />
                <h3 className="text-lg font-bold font-headline">Actionable Insights</h3>
                <p className="text-sm text-muted-foreground">
                  Define concrete action plans for your KPIs and review past records to prepare for future check-ins.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 1-on-1 Compass. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
