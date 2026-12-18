import type { FamilyStatusTone } from './FamilyStatusBadge';
export type FamilyCalendarDay = {
    date: string;
    label: string;
    tone?: FamilyStatusTone;
    disabled?: boolean;
    marker?: string;
};
export type FamilyMonthCalendarProps = {
    month: string;
    label: string;
    weekdays: readonly [string, string, string, string, string, string, string];
    days?: readonly FamilyCalendarDay[];
    selectedDate?: string;
    today?: string;
    onSelect: (date: string) => void;
    dateLabel?: (date: string) => string;
};
/** Date are ISO calendar days. Weekdays and grid start on Monday. */
export declare function FamilyMonthCalendar({ month, label, weekdays, days, selectedDate, today, onSelect, dateLabel }: FamilyMonthCalendarProps): import("react").JSX.Element;
