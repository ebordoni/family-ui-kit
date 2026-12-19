import { Checkbox } from '@mantine/core';
import type { ComponentProps } from 'react';
export type FamilyCheckboxProps = ComponentProps<typeof Checkbox> & {
    familyBorder?: boolean;
};
export declare function FamilyCheckbox({ className, familyBorder, ...props }: FamilyCheckboxProps): import("react").JSX.Element;
