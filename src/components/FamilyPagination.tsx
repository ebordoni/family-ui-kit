import { Pagination } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyPaginationProps = ComponentProps<typeof Pagination> & { familyActiveBorder?: boolean }
export function FamilyPagination({ className, familyActiveBorder = true, ...props }: FamilyPaginationProps) {
  return <Pagination {...props} className={[familyActiveBorder && 'family-pagination', className].filter(Boolean).join(' ')} />
}
