import type { FamilyButtonProps } from './FamilyButton';
export type FamilyFilterChipProps = Omit<FamilyButtonProps, 'aria-pressed'> & {
    selected: boolean;
};
export declare function FamilyFilterChip({ selected, className, ...props }: FamilyFilterChipProps): import("react").JSX.Element;
