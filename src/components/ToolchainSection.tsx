import {
  Briefcase,
  Columns3,
  FileSpreadsheet,
  FileText,
  FolderTree,
  HardDrive,
  Kanban,
  LayoutGrid,
  Mail,
  MessageSquare,
  NotebookPen,
  PhoneCall,
  Sheet,
  Table,
  Users,
  Video,
} from 'lucide-react';
import { TOOL_CATEGORIES, type ToolCategory } from '../data/clearCountData';

const CATEGORY_ICONS: Record<ToolCategory['icon'], typeof Briefcase> = {
  briefcase: Briefcase,
  sheet: Sheet,
  'message-square': MessageSquare,
  kanban: Kanban,
};

const TOOL_ICONS = {
  'layout-grid': LayoutGrid,
  'file-text': FileText,
  'hard-drive': HardDrive,
  users: Users,
  table: Table,
  'file-spreadsheet': FileSpreadsheet,
  'folder-tree': FolderTree,
  mail: Mail,
  video: Video,
  'phone-call': PhoneCall,
  'columns-3': Columns3,
  'notebook-pen': NotebookPen,
} as const;

export function ToolchainSection() {
  return (
    <section
      id="tools"
      className="py-16 lg:py-24 bg-light-surface dark:bg-dark-surface-container-lowest border-t border-light-outline-variant/60 dark:border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="max-w-2xl mb-12">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary dark:text-dark-on-surface mb-gutter-sm text-balance">
            Technology That Keeps Work Moving
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Using practical digital tools to organize information, collaborate efficiently, and simplify everyday workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {TOOL_CATEGORIES.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.icon];
            return (
              <div
                key={category.id}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-2 text-light-secondary dark:text-dark-primary">
                  <CategoryIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-title text-title-md text-light-primary dark:text-dark-on-surface">
                    {category.title}
                  </h3>
                </div>
                <ul className="space-y-2.5 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface-variant">
                  {category.tools.map((tool) => {
                    const ToolIcon = TOOL_ICONS[tool.icon];
                    return (
                      <li
                        key={tool.name}
                        className="flex items-center gap-2.5 rounded-sm bg-light-surface dark:bg-dark-surface-container px-3 py-2"
                      >
                        <ToolIcon className="w-4 h-4 text-primary-teal shrink-0" aria-hidden="true" />
                        <span>{tool.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
