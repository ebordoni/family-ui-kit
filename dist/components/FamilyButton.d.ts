import { type ButtonProps } from '@mantine/core';
import type { ComponentPropsWithoutRef } from 'react';
export type FamilyButtonProps = ButtonProps & ((ComponentPropsWithoutRef<'button'> & {
    component?: 'button';
}) | (ComponentPropsWithoutRef<'a'> & {
    component: 'a';
}));
export declare function FamilyButton(props: FamilyButtonProps): import("react").JSX.Element;
