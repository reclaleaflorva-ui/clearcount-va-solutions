import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CalendarCheck2,
  Check,
  CheckCircle2,
  FileSpreadsheet,
  FolderCheck,
  ListChecks,
  ShieldCheck,
  Table2,
} from 'lucide-react';

interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

const INITIAL_CHECKLIST: ChecklistItem[] = [
  { id: 'inbox', label: 'Inbox triage & replies', done: true },
  { id: 'sheets', label: 'Spreadsheet cleanup', done: true },
  { id: 'naming', label: 'Document naming', done: true },
];

export function HeroSection() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>(INITIAL_CHECKLIST);

  const toggleChecklistItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-light-surface-container-lowest via-light-surface to-light-surface-container-low dark:from-dark-surface-container-lowest dark:via-dark-surface dark:to-dark-surface-container-low pt-12 pb-16 lg:pt-20 lg:pb-24"
    >
      {/* Subtle Abstract Wave & Dot Pattern */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 opacity-40 dark:opacity-20" aria-hidden="true">
        <svg viewBox="0 0 1440 160" fill="none" className="w-full h-auto" preserveAspectRatio="none">
          <path d="M0 96C240 144 480 32 720 72C960 112 1200 144 1440 64V160H0V96Z" fill="#DDF5F5" />
          <path
            d="M0 120C320 64 640 152 960 104C1200 68 1340 96 1440 120V160H0V120Z"
            fill="#00BFC0"
            fillOpacity="0.16"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-light-secondary-container dark:bg-dark-secondary-container px-3.5 py-1.5 border border-primary-teal/30">
            <span className="w-2 h-2 rounded-full bg-primary-teal" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase tracking-wider text-light-on-secondary-container dark:text-dark-on-secondary-container">
              VIRTUAL ASSISTANT &amp; DATA SOLUTIONS
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary dark:text-dark-on-surface text-balance">
            Organize Your Business. Simplify Your Work. Grow with Confidence.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            Reliable virtual assistance and data solutions that help businesses stay organized, manage information efficiently, and focus on what matters most.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-lg py-3.5 font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal transition-transform duration-state-change active:scale-[0.99] whitespace-nowrap"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-on-surface px-gutter-lg py-3.5 font-label text-label-lg hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal transition-colors duration-state-change whitespace-nowrap"
            >
              <span>Explore My Services</span>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <div className="inline-flex items-center gap-2 text-light-on-surface dark:text-dark-on-surface">
              <CheckCircle2 className="w-4 h-4 text-light-secondary dark:text-dark-primary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg">Detail-Oriented</span>
            </div>
            <div className="inline-flex items-center gap-2 text-light-on-surface dark:text-dark-on-surface">
              <CheckCircle2 className="w-4 h-4 text-light-secondary dark:text-dark-primary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg">Organized &amp; Reliable</span>
            </div>
            <div className="inline-flex items-center gap-2 text-light-on-surface dark:text-dark-on-surface">
              <CheckCircle2 className="w-4 h-4 text-light-secondary dark:text-dark-primary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg">Tech-Savvy</span>
            </div>
          </div>
        </div>

        {/* Right Column: Virtual Workspace & Organized Dashboard Illustration */}
        <div className="lg:col-span-6">
          <div className="relative rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg sm:p-gutter-xl shadow-lg">
            {/* Workspace Header */}
            <div className="flex items-center justify-between pb-gutter-md mb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-3 h-3 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant shrink-0" />
                <span className="w-3 h-3 rounded-full bg-primary-teal/60 shrink-0" />
                <span className="w-3 h-3 rounded-full bg-bright-aqua shrink-0" />
                <span className="ml-2 font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  ClearCount Workspace
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container px-2.5 py-1 font-label text-label-sm text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Confidential
              </span>
            </div>

            {/* Main Laptop / Dashboard Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md">
              {/* Organized Data Table Card */}
              <div className="sm:col-span-7 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container p-gutter-md">
                <div className="flex items-center justify-between mb-gutter-sm gap-2">
                  <div className="flex items-center gap-2">
                    <Table2 className="w-4 h-4 text-light-secondary dark:text-dark-primary shrink-0" aria-hidden="true" />
                    <span className="font-title text-title-md text-light-primary dark:text-dark-on-surface">
                      Operations Sheet
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-light-secondary dark:text-dark-primary">
                    Structured
                  </span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-3 py-2 border border-light-outline-variant/60 dark:border-dark-outline-variant">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-primary-teal shrink-0" aria-hidden="true" />
                      <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                        Client Records
                      </span>
                    </div>
                    <span className="font-mono text-label-sm text-light-secondary dark:text-dark-primary tabular-nums">
                      Verified
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-3 py-2 border border-light-outline-variant/60 dark:border-dark-outline-variant">
                    <div className="flex items-center gap-2">
                      <FolderCheck className="w-4 h-4 text-primary-teal shrink-0" aria-hidden="true" />
                      <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                        Digital Filing
                      </span>
                    </div>
                    <span className="font-mono text-label-sm text-light-secondary dark:text-dark-primary tabular-nums">
                      Indexed
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-3 py-2 border border-light-outline-variant/60 dark:border-dark-outline-variant">
                    <div className="flex items-center gap-2">
                      <CalendarCheck2 className="w-4 h-4 text-primary-teal shrink-0" aria-hidden="true" />
                      <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                        Weekly Schedule
                      </span>
                    </div>
                    <span className="font-mono text-label-sm text-light-secondary dark:text-dark-primary tabular-nums">
                      Synced
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Analytics & Task Checklist Column */}
              <div className="sm:col-span-5 flex flex-col gap-gutter-md">
                {/* Chart-inspired Mini Card */}
                <div className="rounded-lg bg-deep-navy text-pure-white p-gutter-md shadow-sm">
                  <div className="flex items-center justify-between mb-gutter-sm">
                    <span className="font-label text-label-sm text-bright-aqua">Workflow Clarity</span>
                    <BarChart3 className="w-4 h-4 text-bright-aqua" aria-hidden="true" />
                  </div>
                  <div className="flex items-end gap-2 h-14 pt-2" aria-hidden="true">
                    <span className="flex-1 rounded-sm bg-dark-teal h-6" />
                    <span className="flex-1 rounded-sm bg-primary-teal/70 h-9" />
                    <span className="flex-1 rounded-sm bg-primary-teal h-11" />
                    <span className="flex-1 rounded-sm bg-bright-aqua h-14" />
                  </div>
                </div>

                {/* Interactive Task Checklist Card */}
                <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container p-gutter-md">
                  <div className="flex items-center gap-2 mb-gutter-sm">
                    <ListChecks className="w-4 h-4 text-light-secondary dark:text-dark-primary" aria-hidden="true" />
                    <span className="font-label text-label-lg text-light-primary dark:text-dark-on-surface">
                      Daily Checklist
                    </span>
                  </div>
                  <ul className="space-y-2 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {checklist.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => toggleChecklistItem(item.id)}
                          aria-pressed={item.done}
                          className="w-full flex items-center gap-2 text-left rounded-sm py-0.5 hover:text-light-primary dark:hover:text-dark-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal transition-colors duration-state-change cursor-pointer"
                        >
                          <span
                            className={`w-4 h-4 rounded-sm flex items-center justify-center shrink-0 transition-colors ${
                              item.done
                                ? 'text-primary-teal'
                                : 'border border-light-outline-variant dark:border-dark-outline-variant text-transparent'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                          <span className={item.done ? '' : 'line-through opacity-70'}>
                            {item.label}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
