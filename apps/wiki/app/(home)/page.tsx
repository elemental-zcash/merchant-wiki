import Link from 'next/link';
import { ArrowRight, BookOpen, CreditCard, Plug, Store } from 'lucide-react';

const sections = [
  { number: '01', title: 'Start accepting Zcash', description: 'Map out your setup and walk through a first payment.', href: '/docs/getting-started', icon: Store },
  { number: '02', title: 'Build your checkout', description: 'Understand requests, confirmations, and payment exceptions.', href: '/docs/payments', icon: CreditCard },
  { number: '03', title: 'Connect your tools', description: 'Explore a BTCPay Server path or plan a custom integration.', href: '/docs/integrations', icon: Plug },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <section className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-6 text-xs font-semibold tracking-[0.2em] uppercase text-fd-muted-foreground">The merchant handbook · Community edition</p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">Private payments.<br /><span className="text-fd-muted-foreground">Practical guidance.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fd-muted-foreground">A shared knowledge base for businesses accepting Zcash. From your first payment to the systems behind your checkout.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/docs/getting-started" className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-3 font-medium text-fd-primary-foreground">Get started <ArrowRight className="size-4" /></Link>
            <Link href="/docs" className="inline-flex items-center gap-2 rounded-lg border px-5 py-3 font-medium hover:bg-fd-accent"><BookOpen className="size-4" /> Browse the wiki</Link>
          </div>
        </div>
        <aside className="rounded-2xl border bg-fd-card p-8">
          <span className="zcash-mark mb-8 size-12 text-2xl" aria-hidden="true">Z</span>
          <p className="text-xs font-semibold tracking-widest uppercase text-fd-muted-foreground">From request to receipt</p>
          <ol className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><span className="text-fd-muted-foreground">01 /</span> Create a payment request</li>
            <li className="flex gap-3"><span className="text-fd-muted-foreground">02 /</span> Customer pays with their wallet</li>
            <li className="flex gap-3"><span className="text-fd-muted-foreground">03 /</span> Verify the payment and fulfill</li>
          </ol>
          <p className="mt-8 border-t pt-5 text-sm leading-relaxed text-fd-muted-foreground">An initial handbook, built in the open. Help turn tested merchant workflows into useful documentation.</p>
        </aside>
      </section>
      <section className="mt-20 grid gap-4 md:grid-cols-3" aria-label="Explore the handbook">
        {sections.map(({ number, title, description, href, icon: Icon }) => (
          <Link key={href} href={href} className="group rounded-xl border p-6 transition-colors hover:bg-fd-accent">
            <div className="mb-8 flex items-center justify-between"><Icon className="size-5 text-fd-muted-foreground" /><span className="font-mono text-xs text-fd-muted-foreground">{number}</span></div>
            <h2 className="flex items-center justify-between text-lg font-semibold">{title}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></h2>
            <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{description}</p>
          </Link>
        ))}
      </section>
      <footer className="mt-12 flex flex-wrap justify-between gap-3 border-t pt-6 text-sm text-fd-muted-foreground">
        <span>Open documentation for the Zcash merchant community.</span>
        <Link className="underline underline-offset-4" href="/docs/contributing">Contribute to the wiki</Link>
      </footer>
    </main>
  );
}
