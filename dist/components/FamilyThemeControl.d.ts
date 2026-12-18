import type { ReactNode } from 'react';
export type FamilyThemeControlProps = {
    darkLabel: string;
    lightLabel: string;
    darkIcon: ReactNode;
    lightIcon: ReactNode;
    inMenu?: boolean;
};
export declare function FamilyThemeControl({ darkLabel, lightLabel, darkIcon, lightIcon, inMenu }: FamilyThemeControlProps): import("react").JSX.Element;
