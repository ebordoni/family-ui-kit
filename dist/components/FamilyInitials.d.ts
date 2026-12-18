import type { HTMLAttributes } from 'react';
export type FamilyInitialsProps = HTMLAttributes<HTMLSpanElement> & {
    name: string;
    large?: boolean;
    locale?: string;
};
export declare function FamilyInitials({ name, large, locale, className, ...props }: FamilyInitialsProps): import("react").JSX.Element;
