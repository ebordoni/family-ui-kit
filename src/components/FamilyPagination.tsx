import { Pagination } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyPaginationProps = ComponentProps<typeof Pagination>
export function FamilyPagination({ className, ...props }: FamilyPaginationProps) {
  return <Pagination {...props} className={['family-pagination', className].filter(Boolean).join(' ')} />
}
