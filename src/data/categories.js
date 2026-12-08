import {
  HelpdeskIcon,
  HrmsIcon,
  SalesIcon,
  AdminIcon,
  FieldVisitIcon,
} from '@site/src/components/ModuleIcons';

// The module list. Add/remove entries here as modules are installed/retired —
// this is the single source of truth for the homepage's module cards and the guide tabs.
//
// - `slug` is the folder name under docs/. The homepage counts the guides in that folder
//   automatically, so the "N guides" number never needs editing by hand.
// - `items` are the topic chips on each card; each `href` must be a real docs route.
// - `featured` are the guides listed in the hero's "Browse the guides" tabs. Guides that do not
//   exist in the selected docs (Nebero or Client) are skipped automatically, and at most 5 are
//   shown. Each `href` must be a real docs route (the build fails on broken links).
// - `accent` is a CSS variable (defined in src/css/custom.css) so it adapts to light/dark.
const Categories = [
  {
    title: 'Helpdesk Support',
    tab: 'Helpdesk',
    slug: 'helpdesk-support',
    href: '/docs/helpdesk-support',
    description: 'Tickets, teams, SLAs, and PBX call handling.',
    icon: HelpdeskIcon,
    accent: 'var(--accent-3)',
    items: [
      { label: 'Tickets', href: '/docs/helpdesk-support/tickets' },
      { label: 'SLA', href: '/docs/helpdesk-support/sla' },
      { label: 'PBX', href: '/docs/helpdesk-support/pbx' },
    ],
    featured: [
      { label: 'Helpdesk Support Overview', href: '/docs/helpdesk-support/overview' },
      { label: 'Getting Started', href: '/docs/helpdesk-support/tickets/getting-started' },
      { label: 'Working a Ticket', href: '/docs/helpdesk-support/tickets/working-a-ticket' },
      { label: 'SLA Overview', href: '/docs/helpdesk-support/sla/overview' },
      { label: 'Incoming Calls', href: '/docs/helpdesk-support/pbx/incoming-calls' },
    ],
  },
  {
    title: 'Field Visit',
    tab: 'Field Visit',
    slug: 'field-visit',
    href: '/docs/field-visit',
    description:
      'Logging on-site field visits, manager approvals, and live GPS tracking of installers.',
    icon: FieldVisitIcon,
    accent: 'var(--accent-5)',
    items: [
      { label: 'Installer', href: '/docs/field-visit/logging-a-field-visit' },
      { label: 'Approvals & Work Source', href: '/docs/field-visit/approvals-and-work-source' },
      { label: 'Tracking Progress', href: '/docs/field-visit/manager-tracking-progress' },
    ],
    featured: [
      {
        label: 'Installer — Logging a Field Visit',
        href: '/docs/field-visit/logging-a-field-visit',
      },
      { label: 'Approvals & Work Source', href: '/docs/field-visit/approvals-and-work-source' },
      {
        label: 'Manager — Tracking Progress',
        href: '/docs/field-visit/manager-tracking-progress',
      },
    ],
  },
  {
    title: 'HRMS',
    tab: 'HRMS',
    slug: 'hrms',
    href: '/docs/hrms',
    description: 'Payroll, employee records, attendance, expenses, and discuss.',
    icon: HrmsIcon,
    accent: 'var(--accent-2)',
    items: [
      { label: 'Payroll', href: '/docs/hrms/payroll' },
      { label: 'Employee', href: '/docs/hrms/employee' },
      { label: 'Attendance', href: '/docs/hrms/attendance' },
      { label: 'Expenses', href: '/docs/hrms/expenses' },
      { label: 'Discuss', href: '/docs/hrms/discuss' },
    ],
    featured: [
      { label: 'Payroll India — User Manual', href: '/docs/hrms/payroll/payroll-india' },
      { label: 'Employee Records', href: '/docs/hrms/employee/employee-records' },
      { label: 'Time Off — Employee Guide', href: '/docs/hrms/employee/Time_Off_Manual-Employee' },
      {
        label: 'Attendance Regularization',
        href: '/docs/hrms/attendance/Attendance_Regularization',
      },
      {
        label: 'Expense Management Guide',
        href: '/docs/hrms/expenses/Expense_User_Manual-Admin_and_User',
      },
    ],
  },
  {
    title: 'Sales',
    tab: 'Sales',
    slug: 'sales',
    href: '/docs/sales',
    description: 'CRM, quotations, and sales orders.',
    icon: SalesIcon,
    accent: 'var(--accent-4)',
    items: [
      { label: 'CRM', href: '/docs/sales/crm' },
      { label: 'Sales', href: '/docs/sales/sales' },
    ],
    featured: [
      { label: 'Managing the Pipeline', href: '/docs/sales/crm/pipeline' },
      { label: 'Leads & Opportunities', href: '/docs/sales/crm/leads-opportunities' },
      { label: 'Creating a Quotation', href: '/docs/sales/sales-app/creating-a-quotation' },
      { label: 'LED Screen Configuration', href: '/docs/sales/sales-app/led-screen-configuration' },
      { label: 'Quotation Approval', href: '/docs/sales/sales-app/quotation-approval' },
      {
        label: 'Sending & Confirming a Quotation',
        href: '/docs/sales/sales-app/sending-confirming-quotation',
      },
      { label: 'Sales Quotations', href: '/docs/sales/crm/quotation' },
    ],
  },
  {
    title: 'Administration',
    tab: 'Admin',
    slug: 'administration',
    href: '/docs/administration',
    description: 'User creation, employee creation, and access rights.',
    icon: AdminIcon,
    accent: 'var(--accent-1)',
    items: [
      { label: 'User Creation', href: '/docs/administration/user-creation' },
      { label: 'Access Rights', href: '/docs/administration/access-rights' },
      { label: 'Employee Creation', href: '/docs/administration/employee-creation' },
    ],
    featured: [
      { label: 'User Creation', href: '/docs/administration/user-creation' },
      { label: 'Employee Creation', href: '/docs/administration/employee-creation' },
      { label: 'Access Rights', href: '/docs/administration/access-rights' },
    ],
  },
];

// One good first guide per module, shown in the "Start here" row.
export const StartHere = [
  {
    module: 'Field Visit',
    accent: 'var(--accent-5)',
    label: 'Installer — Logging a Field Visit',
    text: 'How installers record on-site field visits.',
    href: '/docs/field-visit/logging-a-field-visit',
  },
  {
    module: 'HRMS',
    accent: 'var(--accent-2)',
    label: 'Payroll India — User Manual',
    text: 'Generate, verify, and confirm payslips.',
    href: '/docs/hrms/payroll/payroll-india',
  },
  {
    module: 'Sales',
    accent: 'var(--accent-4)',
    label: 'Leads & Opportunities',
    text: 'Track a deal through the pipeline.',
    href: '/docs/sales/crm/leads-opportunities',
  },
  {
    module: 'Administration',
    accent: 'var(--accent-1)',
    label: 'User Creation',
    text: 'Add a user and assign access rights.',
    href: '/docs/administration/user-creation',
  },
];

export default Categories;
