import type { HTMLAttributes } from 'react';
export type FamilyDateTileProps = HTMLAttributes<HTMLDivElement> & {
    day: string | number;
    label: string;
};
export declare function FamilyDateTile({ day, label, className, ...props }: FamilyDateTileProps): import("react").JSX.Element;
