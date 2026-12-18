import type { HTMLAttributes } from 'react';
export type FamilyInitialsProps = HTMLAttributes<HTMLSpanElement> & {
    name: string;
    large?: boolean;
};
export declare function FamilyInitials({ name, large, className, ...props }: FamilyInitialsProps): import("react").JSX.Element;
