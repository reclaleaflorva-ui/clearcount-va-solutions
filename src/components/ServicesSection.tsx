import { CalendarClock, Check, Database, FolderKanban, SearchCheck } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/clearCountData';

const SERVICE_ICONS: Record<ServiceItem['icon'], typeof Database> = {
  database: Database,
  'calendar-clock': CalendarClock,
  'folder-kanban': FolderKanban,
  'search-check': SearchCheck,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 lg:py-24 bg-light-surface dark:bg-dark-surface-container-lowest border-t border-light-outline-variant/60 dark:border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="max-w-2xl mb-12">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary dark:text-dark-on-surface mb-gutter-sm text-balance">
            Reliable Support for Your Business
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Practical virtual assistance designed to simplify your workload and keep your operations organized.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <article
                key={service.id}
                className="h-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg shadow-sm flex flex-col gap-gutter-md hover:-translate-y-1 hover:border-primary-teal transition-transform duration-state-change"
              >
                <div className="w-12 h-12 rounded-md bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-primary flex items-center justify-center">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-title text-title-lg text-light-primary dark:text-dark-on-surface mb-gutter-xs">
                    {service.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {service.summary}
                  </p>
                </div>
                <ul className="mt-auto space-y-2 pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant font-body text-body-sm text-light-on-surface dark:text-dark-on-surface-variant">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-primary-teal mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
