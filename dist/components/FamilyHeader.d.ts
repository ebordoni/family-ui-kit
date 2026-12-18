import type { ReactNode } from 'react';
export type FamilyHeaderProps = {
    title: string;
    subtitle?: string;
    logo?: ReactNode;
    href?: string;
    actions?: ReactNode;
    below?: ReactNode;
    tone?: 'orange' | 'yellow';
    lead?: ReactNode;
};
export declare function FamilyHeader({ title, subtitle, logo, href, actions, below, tone, lead }: FamilyHeaderProps): import("react").JSX.Element;
