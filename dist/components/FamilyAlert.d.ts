import { Alert } from '@mantine/core';
import type { ComponentProps } from 'react';
export type FamilyAlertProps = ComponentProps<typeof Alert> & {
    overflowVisible?: boolean;
};
export declare function FamilyAlert({ className, overflowVisible, ...props }: FamilyAlertProps): import("react").JSX.Element;
