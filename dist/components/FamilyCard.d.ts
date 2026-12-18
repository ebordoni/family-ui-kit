import { type PaperProps } from '@mantine/core';
import type { ComponentPropsWithoutRef } from 'react';
export type FamilyCardProps = PaperProps & ComponentPropsWithoutRef<'div'> & {
    component?: 'div' | 'article' | 'section';
};
export declare function FamilyCard({ className, ...props }: FamilyCardProps): import("react").JSX.Element;
