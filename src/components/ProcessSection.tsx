import { PROCESS_STEPS } from '../data/clearCountData';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-16 lg:py-24 bg-light-surface-container-lowest dark:bg-dark-surface border-t border-light-outline-variant/60 dark:border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="max-w-2xl mb-12">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary dark:text-dark-on-surface text-balance">
            Simple Process. Organized Results.
          </h2>
        </div>

        {/* Horizontal on Desktop (lg:grid-cols-4), Vertical on Mobile */}
        <div className="relative grid grid-cols-1 lg:grid-cols-4 gap-gutter-lg">
          {/* Desktop Horizontal Progress Line */}
          <div
            className="hidden lg:block absolute top-6 left-10 right-10 h-0.5 bg-light-outline-variant dark:bg-dark-outline-variant"
            aria-hidden="true"
          >
            <div className="h-full w-full bg-gradient-to-r from-primary-teal via-bright-aqua to-dark-teal opacity-70" />
          </div>

          {PROCESS_STEPS.map((step, index) => (
            <div key={step.number} className="relative flex lg:flex-col gap-gutter-md">
              <div className="flex flex-col items-center lg:items-start shrink-0">
                <span
                  className={`relative z-10 w-12 h-12 rounded-full font-mono text-mono-md flex items-center justify-center ring-4 ring-light-surface-container-lowest dark:ring-dark-surface tabular-nums ${
                    step.highlight
                      ? 'bg-primary-teal text-deep-navy'
                      : 'bg-deep-navy dark:bg-dark-primary text-pure-white dark:text-dark-on-primary'
                  }`}
                >
                  {step.number}
                </span>
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="lg:hidden w-0.5 flex-1 bg-primary-teal/40 my-2" aria-hidden="true" />
                )}
              </div>

              <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low p-gutter-lg flex-1">
                <h3 className="font-title text-title-lg text-light-primary dark:text-dark-on-surface mb-gutter-xs">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
