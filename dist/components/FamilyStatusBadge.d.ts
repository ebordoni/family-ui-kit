import { type BadgeProps } from '@mantine/core';
import type { ComponentPropsWithoutRef } from 'react';
export type FamilyStatusTone = 'neutral' | 'orange' | 'mint' | 'violet' | 'yellow';
export type FamilyStatusBadgeProps = BadgeProps & ComponentPropsWithoutRef<'div'> & {
    tone?: FamilyStatusTone;
};
export declare function FamilyStatusBadge({ tone, className, ...props }: FamilyStatusBadgeProps): import("react").JSX.Element;
