import { Pagination } from '@mantine/core';
import type { ComponentProps } from 'react';
export type FamilyPaginationProps = ComponentProps<typeof Pagination> & {
    familyActiveBorder?: boolean;
};
export declare function FamilyPagination({ className, familyActiveBorder, ...props }: FamilyPaginationProps): import("react").JSX.Element;
