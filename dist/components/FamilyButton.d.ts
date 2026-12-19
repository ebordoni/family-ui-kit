import { type ButtonProps } from '@mantine/core';
import type { ComponentPropsWithRef } from 'react';
export type FamilyButtonProps = ButtonProps & ((ComponentPropsWithRef<'button'> & {
    component?: 'button';
}) | (ComponentPropsWithRef<'a'> & {
    component: 'a';
}));
export declare function FamilyButton(props: FamilyButtonProps): import("react").JSX.Element;
