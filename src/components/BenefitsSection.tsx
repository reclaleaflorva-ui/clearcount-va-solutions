import { Clock, FolderCheck, TrendingUp } from 'lucide-react';

const BENEFITS = [
  {
    title: 'Save Time & Increase Productivity',
    description:
      'Delegate repetitive administrative tasks and reclaim time for important business priorities.',
    icon: Clock,
    barVariant: 'right',
  },
  {
    title: 'Get Organized',
    description:
      'Maintain structured documents, accurate records, and organized workflows.',
    icon: FolderCheck,
    barVariant: 'left',
  },
  {
    title: 'Focus on What Matters Most',
    description:
      'Get dependable support behind the scenes while concentrating on business growth.',
    icon: TrendingUp,
    barVariant: 'right-aqua',
  },
] as const;

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="py-16 lg:py-24 bg-light-surface-container-lowest dark:bg-dark-surface border-t border-light-outline-variant/60 dark:border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="max-w-2xl mb-12">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary dark:text-dark-on-surface text-balance">
            Work Smarter, Not Harder
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article
                key={benefit.title}
                className="h-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="w-11 h-11 rounded-md bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-title text-title-lg text-light-primary dark:text-dark-on-surface">
                    {benefit.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {benefit.description}
                  </p>
                </div>

                {benefit.barVariant === 'right' && (
                  <div className="pt-gutter-sm flex items-center gap-2" aria-hidden="true">
                    <span className="h-1.5 flex-1 rounded-full bg-primary-teal/30" />
                    <span className="h-1.5 w-16 rounded-full bg-primary-teal" />
                  </div>
                )}
                {benefit.barVariant === 'left' && (
                  <div className="pt-gutter-sm flex items-center gap-2" aria-hidden="true">
                    <span className="h-1.5 w-12 rounded-full bg-primary-teal" />
                    <span className="h-1.5 flex-1 rounded-full bg-primary-teal/30" />
                  </div>
                )}
                {benefit.barVariant === 'right-aqua' && (
                  <div className="pt-gutter-sm flex items-center gap-2" aria-hidden="true">
                    <span className="h-1.5 flex-1 rounded-full bg-primary-teal/30" />
                    <span className="h-1.5 w-20 rounded-full bg-bright-aqua" />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
