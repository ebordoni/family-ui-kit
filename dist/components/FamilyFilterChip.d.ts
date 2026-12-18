import type { FamilyButtonProps } from './FamilyButton';
export type FamilyFilterChipProps = Omit<Extract<FamilyButtonProps, {
    component?: 'button';
}>, 'aria-pressed'> & {
    selected: boolean;
};
export declare function FamilyFilterChip({ selected, className, ...props }: FamilyFilterChipProps): import("react").JSX.Element;
