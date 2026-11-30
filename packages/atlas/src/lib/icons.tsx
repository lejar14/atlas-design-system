// The few icons Atlas components draw themselves, inlined so the package does
// not depend on lucide-react (~48 MB installed). Paths copied from Lucide
// (https://lucide.dev, ISC License, Copyright (c) Lucide Contributors).
// Icon props still accept any lucide-react icon, or any component matching AtlasIcon.
import type { ComponentType, ReactNode } from "react"

export interface AtlasIconProps {
    size?: number | string
    strokeWidth?: number | string
    className?: string
    "aria-hidden"?: boolean | "true" | "false"
}

/** Any icon component: a lucide-react icon, or your own taking AtlasIconProps. */
export type AtlasIcon = ComponentType<AtlasIconProps>

function icon(children: ReactNode): AtlasIcon {
    return function Icon({ size = 24, strokeWidth = 2, className, ...rest }) {
        return (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={className}
                {...rest}
            >
                {children}
            </svg>
        )
    }
}

export const CalendarDays = icon(<>
    <path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" />
    <path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" />
</>)
export const ChevronLeft = icon(<path d="m15 18-6-6 6-6" />)
export const ChevronRight = icon(<path d="m9 18 6-6-6-6" />)
export const X = icon(<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>)
export const Check = icon(<path d="M20 6 9 17l-5-5" />)
export const Minus = icon(<path d="M5 12h14" />)
export const Upload = icon(<><path d="M12 3v12" /><path d="m17 8-5-5-5 5" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /></>)
export const Info = icon(<><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></>)
export const CheckCircle2 = icon(<><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>)
export const XCircle = icon(<><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></>)
export const AlertCircle = icon(<><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></>)
export const AlertTriangle = icon(<>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" />
</>)
