import { Layers, Sparkles, Target } from 'lucide-react';

const BRAND_QUALITIES = [
  {
    title: 'Detail-Oriented',
    description: 'I value accuracy, consistency, and attention to the little things.',
    icon: Target,
  },
  {
    title: 'Organized',
    description: 'I help create structure in daily tasks, documents, and business processes.',
    icon: Layers,
  },
  {
    title: 'Growth-Minded',
    description: 'I embrace technology, continuous learning, and smarter ways of working.',
    icon: Sparkles,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-light-surface-container-lowest dark:bg-dark-surface border-t border-light-outline-variant/60 dark:border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-light-secondary-container dark:bg-dark-secondary-container px-3 py-1 font-label text-label-sm text-light-on-secondary-container dark:text-dark-on-secondary-container">
              Your Trusted VA Partner.
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary dark:text-dark-on-surface text-balance">
              Your Reliable Partner Behind the Scenes
            </h2>
            <p className="font-title text-title-md text-light-secondary dark:text-dark-primary text-pretty">
              Hi! I&apos;m your Virtual Assistant, here to help bring structure, clarity, and efficiency to your everyday business operations.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              ClearCount was built around a simple idea: businesses work better when their administrative tasks, documents, and data are organized. I provide dependable virtual assistance and data support so you can spend less time managing the details and more time growing your business.
            </p>
          </div>

          {/* Three Personal Brand Qualities */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
            {BRAND_QUALITIES.map((quality) => {
              const Icon = quality.icon;
              return (
                <article
                  key={quality.title}
                  className="h-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md hover:-translate-y-0.5 transition-transform duration-state-change"
                >
                  <div className="w-11 h-11 rounded-md bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-title text-title-lg text-light-primary dark:text-dark-on-surface">
                    {quality.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {quality.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
