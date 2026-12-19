import { type BadgeProps } from '@mantine/core';
import type { ComponentPropsWithoutRef } from 'react';
export type FamilyStatusTone = 'neutral' | 'orange' | 'mint' | 'violet' | 'yellow';
export type FamilyStatusBadgeProps = BadgeProps & ComponentPropsWithoutRef<'div'> & {
    tone?: FamilyStatusTone;
    familyStyle?: boolean;
};
export declare function FamilyStatusBadge({ tone, familyStyle, className, ...props }: FamilyStatusBadgeProps): import("react").JSX.Element;
