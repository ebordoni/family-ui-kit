import { type ActionIconProps } from '@mantine/core';
import type { ComponentPropsWithoutRef } from 'react';
export type FamilyActionIconProps = ActionIconProps & ComponentPropsWithoutRef<'button'> & {
    'aria-label': string;
};
export declare function FamilyActionIcon({ className, ...props }: FamilyActionIconProps): import("react").JSX.Element;
