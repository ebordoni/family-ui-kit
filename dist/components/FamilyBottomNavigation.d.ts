import type { ReactNode } from 'react';
export type FamilyNavigationItem = {
    value: string;
    label: string;
    icon: ReactNode;
    disabled?: boolean;
};
export type FamilyBottomNavigationProps = {
    label: string;
    items: readonly FamilyNavigationItem[];
    value: string;
    onChange: (value: string) => void;
    action?: ReactNode;
};
export declare function FamilyBottomNavigation({ label, items, value, onChange, action }: FamilyBottomNavigationProps): import("react").JSX.Element;
