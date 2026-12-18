import type { HTMLAttributes } from 'react';
export type FamilyDateTileProps = HTMLAttributes<HTMLDivElement> & {
    day: string | number;
    label: string;
    weekday?: string;
};
export declare function FamilyDateTile({ day, label, weekday, className, ...props }: FamilyDateTileProps): import("react").JSX.Element;
