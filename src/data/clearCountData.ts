export type ServiceOption =
  | 'Data Management & Analysis'
  | 'Administrative Support'
  | 'Document Handling'
  | 'Other Virtual Assistant Tasks'
  | 'Combination of Services';

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  icon: 'database' | 'calendar-clock' | 'folder-kanban' | 'search-check';
  bullets: string[];
  selectValue: ServiceOption;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface ToolCategory {
  id: string;
  title: string;
  icon: 'briefcase' | 'sheet' | 'message-square' | 'kanban';
  tools: {
    name: string;
    icon:
      | 'layout-grid'
      | 'file-text'
      | 'hard-drive'
      | 'users'
      | 'table'
      | 'file-spreadsheet'
      | 'folder-tree'
      | 'mail'
      | 'video'
      | 'phone-call'
      | 'columns-3'
      | 'notebook-pen';
  }[];
}

export interface QuizQuestion {
  question: string;
  options: {
    value: string;
    label: string;
  }[];
}

export interface QuizRecommendation {
  title: string;
  summary: string;
  selectValue: ServiceOption;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Tools', href: '#tools' },
  { label: 'Contact', href: '#contact' },
] as const;

export const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'data-management',
    title: 'Data Management & Analysis',
    summary:
      'Clean, accurate records and structured spreadsheets ready for decision-making.',
    icon: 'database',
    bullets: [
      'Data entry and organization',
      'Spreadsheet management',
      'Data cleaning and formatting',
      'Basic data analysis and reporting',
    ],
    selectValue: 'Data Management & Analysis',
  },
  {
    id: 'admin-support',
    title: 'Administrative Support',
    summary:
      'Dependable day-to-day coordination that keeps your schedule and inbox under control.',
    icon: 'calendar-clock',
    bullets: [
      'Email and calendar management',
      'Scheduling and coordination',
      'Task organization',
      'General administrative assistance',
    ],
    selectValue: 'Administrative Support',
  },
  {
    id: 'document-handling',
    title: 'Document Handling',
    summary:
      'Logical folder structures and consistent digital files you can find in seconds.',
    icon: 'folder-kanban',
    bullets: [
      'Document organization',
      'File management',
      'Data encoding',
      'Digital documentation support',
    ],
    selectValue: 'Document Handling',
  },
  {
    id: 'other-va-tasks',
    title: 'Other Virtual Assistant Tasks',
    summary:
      'Flexible, detail-focused support tailored to your recurring business needs.',
    icon: 'search-check',
    bullets: [
      'Online research',
      'Information gathering',
      'Repetitive task assistance',
      'Other administrative support based on client requirements',
    ],
    selectValue: 'Other Virtual Assistant Tasks',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      "Understand the client's needs, priorities, and business requirements.",
  },
  {
    number: '02',
    title: 'Organize',
    description:
      'Identify tasks, structure information, and establish a clear workflow.',
  },
  {
    number: '03',
    title: 'Execute',
    description:
      'Complete assigned tasks with accuracy, consistency, and attention to detail.',
  },
  {
    number: '04',
    title: 'Improve',
    description:
      'Review completed work, maintain organization, and identify opportunities for better processes.',
    highlight: true,
  },
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'productivity',
    title: 'Productivity & Collaboration',
    icon: 'briefcase',
    tools: [
      { name: 'Google Workspace', icon: 'layout-grid' },
      { name: 'Microsoft Office', icon: 'file-text' },
      { name: 'Google Drive', icon: 'hard-drive' },
      { name: 'Microsoft Teams', icon: 'users' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Organization',
    icon: 'sheet',
    tools: [
      { name: 'Google Sheets', icon: 'table' },
      { name: 'Microsoft Excel', icon: 'file-spreadsheet' },
      { name: 'Data organization tools', icon: 'folder-tree' },
    ],
  },
  {
    id: 'communication',
    title: 'Communication',
    icon: 'message-square',
    tools: [
      { name: 'Gmail', icon: 'mail' },
      { name: 'Zoom', icon: 'video' },
      { name: 'Google Meet', icon: 'phone-call' },
    ],
  },
  {
    id: 'project-management',
    title: 'Project Management',
    icon: 'kanban',
    tools: [
      { name: 'Trello', icon: 'columns-3' },
      { name: 'Notion', icon: 'notebook-pen' },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: 'What do you need help with most?',
    options: [
      { value: 'data', label: 'Data management and spreadsheets' },
      { value: 'admin', label: 'Administrative tasks' },
      { value: 'docs', label: 'Document organization' },
      { value: 'combo', label: 'A combination of tasks' },
    ],
  },
  {
    question: 'What is your biggest challenge?',
    options: [
      { value: 'time', label: 'Too many tasks and not enough time' },
      { value: 'disorganized', label: 'Disorganized files and information' },
      { value: 'repetitive', label: 'Repetitive manual work' },
      {
        value: 'tracking',
        label: 'Difficulty keeping track of daily operations',
      },
    ],
  },
  {
    question: 'What type of support are you looking for?',
    options: [
      { value: 'occasional', label: 'Occasional assistance' },
      { value: 'ongoing', label: 'Regular ongoing support' },
      { value: 'project', label: 'Project-based assistance' },
      { value: 'unsure', label: 'Not sure yet' },
    ],
  },
];

export const QUIZ_SERVICE_MAP: Record<string, QuizRecommendation> = {
  data: {
    title: 'Data Management & Analysis Support',
    summary:
      'ClearCount can clean, structure, and organize your spreadsheets and business records so your data is accurate and easy to review.',
    selectValue: 'Data Management & Analysis',
  },
  admin: {
    title: 'Administrative & Operations Support',
    summary:
      'ClearCount can handle email triage, calendar scheduling, and daily task coordination to free up your schedule.',
    selectValue: 'Administrative Support',
  },
  docs: {
    title: 'Document Handling & Digital Organization',
    summary:
      'ClearCount can build consistent folder hierarchies, encode records, and keep your digital documentation easy to locate.',
    selectValue: 'Document Handling',
  },
  combo: {
    title: 'Integrated Virtual Assistant & Data Support',
    summary:
      'A balanced mix of administrative coordination, document organization, and spreadsheet management tailored to your daily workflow.',
    selectValue: 'Combination of Services',
  },
};

export const QUIZ_CADENCE_MAP: Record<string, string> = {
  occasional:
    'Starting with occasional, on-demand support is a practical way to clear immediate backlogs.',
  ongoing:
    'Regular ongoing support will keep your inbox, files, and spreadsheets consistently organized week to week.',
  project:
    'A focused project-based engagement works well to clean up records and establish repeatable workflows.',
  unsure:
    'We can start with a brief discovery chat to map out the right pace and priorities for your business.',
};

export const SERVICE_SELECT_OPTIONS: ServiceOption[] = [
  'Data Management & Analysis',
  'Administrative Support',
  'Document Handling',
  'Other Virtual Assistant Tasks',
  'Combination of Services',
];
