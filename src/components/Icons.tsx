import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function BrandMark({ className = 'size-11', dropletColor = '#5fd3c8' }: { className?: string; dropletColor?: string }) {
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <rect width="140" height="140" rx="34" fill="#0b4a4d" />
      <path
        d="M20 77h26l12-30 18 58 16-44 8 16h22"
        fill="none"
        stroke="#fff"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M106 19c0 0-17 19-17 30a17 17 0 0 0 34 0c0-11-17-30-17-30Z" fill={dropletColor} />
    </svg>
  );
}

export function ClinicBuildingIllustration({
  variant,
  animated = false,
}: {
  variant: 0 | 1 | 2;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="34 10 292 122"
      aria-hidden="true"
      className={`h-auto w-full ${animated ? 'clinic-float' : ''}`}
      fill="none"
      stroke="#a8813f"
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* Left trees */}
      <circle cx="54" cy="92" r="13" fill="#f3e9d6" />
      <circle cx="43" cy="100" r="10" fill="#f3e9d6" />
      <circle cx="64" cy="101" r="8" fill="#f3e9d6" />
      <path d="M54 100v24M43 106v18M64 107v17" />
      {/* Right trees */}
      <circle cx="306" cy="92" r="13" fill="#f3e9d6" />
      <circle cx="317" cy="100" r="10" fill="#f3e9d6" />
      <circle cx="296" cy="101" r="8" fill="#f3e9d6" />
      <path d="M306 100v24M317 106v18M296 107v17" />

      {variant === 0 && (
        <>
          <rect x="74" y="68" width="52" height="56" fill="#fffaf1" />
          <rect x="126" y="42" width="108" height="82" fill="#fffaf1" />
          <rect x="234" y="68" width="52" height="56" fill="#fffaf1" />
          <path d="M180 18v12M174 24h12" stroke="#11696b" strokeWidth="2.4" className={animated ? 'clinic-pulse' : ''} />
          <rect x="120" y="36" width="120" height="6" fill="#f3e9d6" />
          <rect x="70" y="62" width="56" height="6" fill="#f3e9d6" />
          <rect x="234" y="62" width="56" height="6" fill="#f3e9d6" />
          {[138, 160, 182, 204].map((x) => (
            <g key={x} className={animated ? 'clinic-shimmer' : ''}>
              <rect x={x} y="52" width="14" height="16" fill="#f3e9d6" />
              <rect x={x} y="76" width="14" height="16" fill="#f3e9d6" />
            </g>
          ))}
          {[84, 102, 244, 262].map((x) => (
            <g key={x}>
              <rect x={x} y="76" width="12" height="16" fill="#f3e9d6" />
              <rect x={x} y="98" width="12" height="16" fill="#f3e9d6" />
            </g>
          ))}
          <rect x="166" y="102" width="28" height="22" fill="#dff1ee" />
          <path d="M180 102v22" />
        </>
      )}

      {variant === 1 && (
        <>
          <rect x="72" y="76" width="56" height="48" fill="#fffaf1" />
          <rect x="128" y="34" width="66" height="90" fill="#fffaf1" />
          <rect x="194" y="54" width="90" height="70" fill="#fffaf1" />
          <path d="M161 12v10M156 17h10" stroke="#11696b" strokeWidth="2.4" className={animated ? 'clinic-pulse' : ''} />
          <rect x="124" y="28" width="74" height="6" fill="#f3e9d6" />
          <rect x="194" y="48" width="94" height="6" fill="#f3e9d6" />
          {[138, 156, 174].map((x) => (
            <g key={x} className={animated ? 'clinic-shimmer' : ''}>
              <rect x={x} y="42" width="11" height="14" fill="#f3e9d6" />
              <rect x={x} y="64" width="11" height="14" fill="#f3e9d6" />
              <rect x={x} y="86" width="11" height="14" fill="#f3e9d6" />
            </g>
          ))}
          {[204, 224, 244, 264].map((x) => (
            <g key={x}>
              <rect x={x} y="64" width="12" height="14" fill="#f3e9d6" />
              <rect x={x} y="86" width="12" height="14" fill="#f3e9d6" />
            </g>
          ))}
          <rect x="82" y="86" width="14" height="16" fill="#f3e9d6" />
          <rect x="104" y="86" width="14" height="16" fill="#f3e9d6" />
          <rect x="150" y="106" width="22" height="18" fill="#dff1ee" />
        </>
      )}

      {variant === 2 && (
        <>
          <rect x="66" y="58" width="84" height="66" fill="#fffaf1" />
          <rect x="150" y="34" width="60" height="90" fill="#fffaf1" />
          <rect x="210" y="52" width="82" height="72" fill="#fffaf1" />
          <path d="M180 14v12M174 20h12" stroke="#11696b" strokeWidth="2.4" className={animated ? 'clinic-pulse' : ''} />
          <rect x="146" y="28" width="68" height="6" fill="#f3e9d6" />
          <rect x="62" y="52" width="88" height="6" fill="#f3e9d6" />
          <rect x="210" y="46" width="86" height="6" fill="#f3e9d6" />
          {[76, 94, 112, 130].map((x) => (
            <g key={x}>
              <rect x={x} y="68" width="11" height="14" fill="#f3e9d6" />
              <rect x={x} y="90" width="11" height="14" fill="#f3e9d6" />
            </g>
          ))}
          {[160, 178, 194].map((x) => (
            <g key={x} className={animated ? 'clinic-shimmer' : ''}>
              <rect x={x} y="44" width="10" height="14" fill="#f3e9d6" />
              <rect x={x} y="66" width="10" height="14" fill="#f3e9d6" />
            </g>
          ))}
          {[220, 238, 256, 274].map((x) => (
            <g key={x}>
              <rect x={x} y="64" width="11" height="14" fill="#f3e9d6" />
              <rect x={x} y="86" width="11" height="14" fill="#f3e9d6" />
            </g>
          ))}
          <rect x="168" y="100" width="24" height="24" fill="#dff1ee" />
          <path d="M180 100v24" />
        </>
      )}

      {/* Ground shrubs & double baseline */}
      {Array.from({ length: 24 }).map((_, idx) => (
        <circle key={idx} cx={48 + idx * 11.4} cy="124" r="4" fill="#f3e9d6" />
      ))}
      <path d="M26 128h308M34 131h292" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="13" r="4" />
      <path d="M12 5v2M5.6 7.6l1.4 1.4M18.4 7.6 17 9M3 13h2M19 13h2M4 18h16" />
    </svg>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.5 3.2a8.8 8.8 0 1 0 8.3 11.7 7 7 0 0 1-8.3-11.7Z" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.78 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.14 1.02-2.43.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.82 2.02.89 2.17.07.15.12.33.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.32 2.38 1.46.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.08.13.08.74-.16 1.42Z" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0 1 16 0" />
    </svg>
  );
}

export function StethoscopeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  );
}

export function SearchPlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35M11 8v6M8 11h6" />
    </svg>
  );
}

export function DropIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  );
}

export function HeartPulseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="M3.22 12H9.5l1.5-3 2 6 1.5-3h6.28" />
    </svg>
  );
}

export function HeartOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

export function LungsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 3v9m0 0-3 2m3-2 3 2" />
      <path d="M9 9C6.5 9 4 12.2 4 16.5c0 2.5 1.2 4 3 4 1.6 0 2.5-1 2.5-3V12" />
      <path d="M15 9c2.5 0 5 3.2 5 7.5 0 2.5-1.2 4-3 4-1.6 0-2.5-1-2.5-3V12" />
    </svg>
  );
}

export function ThermometerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
    </svg>
  );
}

export function ScaleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect width="18" height="18" x="3" y="3" rx="3" />
      <path d="M8 10a4 4 0 0 1 8 0l-4 3-4-3Z" />
    </svg>
  );
}

export function GlucometerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect width="12" height="16" x="6" y="3" rx="3" />
      <rect width="6" height="4" x="9" y="6" rx="1" />
      <path d="M12 13v4m-2-2h4" />
    </svg>
  );
}

export function ThyroidIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 4v16" />
      <path d="M12 10c-2-3-7-2.5-7 2 0 3.5 3.5 5 7 3" />
      <path d="M12 10c2-3 7-2.5 7 2 0 3.5-3.5 5-7 3" />
    </svg>
  );
}

export function ElderlyIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="5" r="2" />
      <path d="M10 21v-6l-2-3 3-3 3 3v9M17 14v7M17 14a2 2 0 0 1 2 2" />
    </svg>
  );
}

export function BriefcaseMedicalIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect width="18" height="14" x="3" y="6" rx="2" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M12 10v6m-3-3h6" />
    </svg>
  );
}

export function ClipboardCheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect width="14" height="17" x="5" y="4" rx="2" />
      <path d="M9 4V2h6v2M9 11l1.5 1.5L14 9M9 16h6" />
    </svg>
  );
}

export function ClipboardPlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect width="14" height="17" x="5" y="4" rx="2" />
      <path d="M9 4V2h6v2M12 10v4m-2-2h4" />
    </svg>
  );
}

export function LabFlaskIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 3h6M10 3v5.5L5.5 17a2 2 0 0 0 1.7 3h9.6a2 2 0 0 0 1.7-3L14 8.5V3" />
      <path d="M7.5 14h9" />
    </svg>
  );
}

export function AppleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 6c-2-2.5-6-1.5-7 2-1.5 5 1 11 4.5 12 1.2.4 2.5-.2 2.5-.2s1.3.6 2.5.2C18 19 20.5 13 19 8c-1-3.5-5-4.5-7-2Z" />
      <path d="M12 6c0-2 1.5-3.5 3-4" />
    </svg>
  );
}

export function BottleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M10 3h4v3l2 2v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-2V3Z" />
      <path d="M10 13h4" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="m12 2.5 2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.3l-5.8 3.06 1.11-6.46-4.7-4.58 6.49-.94L12 2.5Z" />
    </svg>
  );
}

export function HandHeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 9.8S8.8 7.9 8.8 5.6A1.9 1.9 0 0 1 12 4.5a1.9 1.9 0 0 1 3.2 1.1c0 2.3-3.2 4.2-3.2 4.2ZM2.5 15.5l2.5-1.8a3.5 3.5 0 0 1 3.3-.5l3.7 1.3a1.3 1.3 0 0 1-.8 2.5l-3.2-.8m4 1.1 5.2-2.6a1.6 1.6 0 0 1 2 2.4l-4.5 3.6a4 4 0 0 1-3.4.8L5.5 19.8l-3 .7" />
    </svg>
  );
}

export function HospitalBuildingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3.5 21h17M5 21V10h4M15 10h4v11M9 21V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v16M12 7v4M10 9h4M11 21v-3.5h2V21M6.5 13h1M6.5 16.5h1M16.5 13h1M16.5 16.5h1" />
    </svg>
  );
}

export function VideoLaptopIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4.5 5.5h15a1 1 0 0 1 1 1V16a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1ZM2 19.5h20M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm-3.5 4a3.5 3.5 0 0 1 7 0" />
    </svg>
  );
}
