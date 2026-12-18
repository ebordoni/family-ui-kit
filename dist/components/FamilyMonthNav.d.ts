import type { ReactNode } from 'react';
export type FamilyMonthNavProps = {
    label: string;
    previousLabel: string;
    nextLabel: string;
    onPrevious: () => void;
    onNext: () => void;
    previousDisabled?: boolean;
    nextDisabled?: boolean;
    previousIcon: ReactNode;
    nextIcon: ReactNode;
};
export declare function FamilyMonthNav({ label, previousLabel, nextLabel, onPrevious, onNext, previousDisabled, nextDisabled, previousIcon, nextIcon }: FamilyMonthNavProps): import("react").JSX.Element;
