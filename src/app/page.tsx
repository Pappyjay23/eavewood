import { siteConfig } from "@/lib/site";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col justify-between px-6 py-8 sm:px-10 sm:py-10">
      <header>
        <p className="text-lg font-medium tracking-[0.32em]">
          {siteConfig.wordmark}
        </p>
      </header>

      <section className="max-w-2xl py-24">
        <h1 className="text-4xl font-medium tracking-tight text-balance sm:text-6xl">
          {siteConfig.name} {siteConfig.descriptor}
        </h1>
        <p className="mt-6 max-w-xl text-base/7 text-[var(--placeholder-muted)] sm:text-lg/8">
          {siteConfig.description}
        </p>
      </section>

      <footer className="text-xs tracking-[0.18em] text-[var(--placeholder-muted)] uppercase">
        {siteConfig.name} {siteConfig.descriptor} — Website in development
      </footer>
    </main>
  );
}
