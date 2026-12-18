import type { ButtonHTMLAttributes, ReactNode } from 'react';
export type FamilyFilterTileProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'> & {
    selected: boolean;
    value: ReactNode;
};
export declare function FamilyFilterTile({ selected, value, children, className, type, ...props }: FamilyFilterTileProps): import("react").JSX.Element;
