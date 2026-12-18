import type { ReactNode } from 'react';
export type FamilyStateProps = {
    loading?: boolean;
    loadingLabel: string;
    error?: ReactNode;
    retryLabel?: string;
    onRetry?: () => void;
};
export declare function FamilyState({ loading, loadingLabel, error, retryLabel, onRetry }: FamilyStateProps): import("react").JSX.Element | null;
