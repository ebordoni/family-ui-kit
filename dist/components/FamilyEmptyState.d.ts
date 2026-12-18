import type { HTMLAttributes, ReactNode } from 'react';
export type FamilyEmptyStateProps = HTMLAttributes<HTMLDivElement> & {
    title: string;
    icon?: ReactNode;
    children?: ReactNode;
};
export declare function FamilyEmptyState({ title, icon, children, className, ...props }: FamilyEmptyStateProps): import("react").JSX.Element;
