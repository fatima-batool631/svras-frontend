const createIcon = (children) => ({ className = '', ...props }) => (
  <svg
    className={`icon ${className}`.trim()}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

export const ShieldLockIcon = createIcon(
  <>
    <path d="M12 3 4.5 6.5V12c0 4.9 3.1 8.6 7.5 9.9 4.4-1.3 7.5-5 7.5-9.9V6.5L12 3Z" />
    <path d="M9.8 11.2a2.2 2.2 0 1 1 4.4 0v1.1H9.8v-1.1Z" />
    <path d="M10.5 12.3h3v3.3h-3z" />
  </>
);
export const MailIcon = createIcon(
  <>
    <path d="M4 6h16v12H4z" />
    <path d="m4 7 8 6 8-6" />
  </>
);
export const LockIcon = createIcon(
  <>
    <rect x="6" y="10" width="12" height="10" rx="2" />
    <path d="M8 10V8a4 4 0 1 1 8 0v2" />
  </>
);
export const EyeIcon = createIcon(
  <>
    <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </>
);
export const EyeOffIcon = createIcon(
  <>
    <path d="m4 4 16 16" />
    <path d="M10.6 10.6A3 3 0 0 0 12 15a3 3 0 0 0 2.1-.9" />
    <path d="M9.2 5.7A11.2 11.2 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a18.6 18.6 0 0 1-4 4.8" />
    <path d="M6.4 7.8A18.7 18.7 0 0 0 2.5 12s3.5 6.5 9.5 6.5c1 0 1.9-.1 2.8-.4" />
  </>
);
export const CheckIcon = createIcon(<path d="m20 6-11 11-5-5" />);
export const CheckCircleIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m9 12 2 2 4-5" />
  </>
);
export const ChevronDownIcon = createIcon(<path d="m6 9 6 6 6-6" />);
export const ChevronRightIcon = createIcon(<path d="m9 6 6 6-6 6" />);
export const BellIcon = createIcon(
  <>
    <path d="M15 17H5l1.5-2.5V11a5.5 5.5 0 0 1 11 0v3.5L19 17h-4" />
    <path d="M10 17a2 2 0 0 0 4 0" />
  </>
);
export const SearchIcon = createIcon(
  <>
    <circle cx="11" cy="11" r="6" />
    <path d="m20 20-3.5-3.5" />
  </>
);
export const PlusIcon = createIcon(<path d="M12 5v14M5 12h14" />);
export const ArrowLeftIcon = createIcon(<path d="m12 19-7-7 7-7M5 12h14" />);
export const PackageIcon = createIcon(
  <>
    <path d="m3 7 9-4 9 4-9 4-9-4Z" />
    <path d="M3 7v10l9 4 9-4V7" />
    <path d="M12 11v10" />
  </>
);
export const DatabaseIcon = createIcon(
  <>
    <ellipse cx="12" cy="5.5" rx="7" ry="3.5" />
    <path d="M5 5.5v6.8c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5V5.5" />
    <path d="M5 12.3c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5" />
  </>
);
export const ScanIcon = createIcon(
  <>
    <path d="M4 8V4h4" />
    <path d="M20 8V4h-4" />
    <path d="M4 16v4h4" />
    <path d="M20 16v4h-4" />
    <path d="M8 12h8" />
  </>
);
export const DownloadIcon = createIcon(
  <>
    <path d="M12 3v10" />
    <path d="m8 9 4 4 4-4" />
    <path d="M4 17v3h16v-3" />
  </>
);
export const RefreshIcon = createIcon(
  <>
    <path d="M20 12a8 8 0 0 1-14.3 5M4 12a8 8 0 0 1 14.3-5" />
    <path d="M8 17H5v3" />
    <path d="M16 7h3V4" />
  </>
);
export const UsersIcon = createIcon(
  <>
    <path d="M16 19a4 4 0 0 0-8 0" />
    <circle cx="12" cy="8" r="3" />
    <circle cx="19" cy="9" r="2" />
    <path d="M17.5 19a3.3 3.3 0 0 0-2.2-3" />
    <path d="M5 19a4 4 0 0 1 8 0" />
  </>
);
export const FileTextIcon = createIcon(
  <>
    <path d="M8 3h6l4 4v14H8z" />
    <path d="M14 3v5h5" />
    <path d="M10 13h4" />
    <path d="M10 17h6" />
  </>
);
export const ChartPieIcon = createIcon(
  <>
    <path d="M12 3v9l7.8 4.5A9 9 0 1 1 12 3Z" />
    <path d="M12 12V3" />
  </>
);
export const GaugeIcon = createIcon(
  <>
    <path d="M4 14a8 8 0 1 1 16 0" />
    <path d="M12 14 16 9" />
    <circle cx="12" cy="14" r="1.5" />
  </>
);
export const ShieldAlertIcon = createIcon(
  <>
    <path d="M12 3 4.5 6.5V12c0 4.9 3.1 8.6 7.5 9.9 4.4-1.3 7.5-5 7.5-9.9V6.5L12 3Z" />
    <path d="M12 8v4" />
    <circle cx="12" cy="15.5" r=".8" fill="currentColor" stroke="none" />
  </>
);
export const EditIcon = createIcon(
  <>
    <path d="M4 20h4l11-11a2.8 2.8 0 0 0-4-4L4 16v4Z" />
    <path d="m13.5 6.5 4 4" />
  </>
);
export const TrashIcon = createIcon(
  <>
    <path d="M5 7h14" />
    <path d="M9 7V4h6v3" />
    <path d="M8 7l1 13h6l1-13" />
  </>
);
export const ClockIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>
);
export const CalendarIcon = createIcon(
  <>
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M8 3v4M16 3v4M4 10h16" />
  </>
);
export const CircleDotIcon = createIcon(<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />);
export const XIcon = createIcon(<path d="m6 6 12 12M18 6 6 18" />);
export const AlertTriangleIcon = createIcon(
  <>
    <path d="M12 4 3 20h18L12 4Z" />
    <path d="M12 9v4" />
    <circle cx="12" cy="16.2" r=".8" fill="currentColor" stroke="none" />
  </>
);