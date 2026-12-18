import type { FamilyButtonProps } from './FamilyButton'
import { FamilyButton } from './FamilyButton'

export type FamilyFilterChipProps = Omit<Extract<FamilyButtonProps, { component?: 'button' }>, 'aria-pressed'> & { selected: boolean }
export function FamilyFilterChip({ selected, className, ...props }: FamilyFilterChipProps) {
  return <FamilyButton {...props} aria-pressed={selected} className={['family-filter-chip', className].filter(Boolean).join(' ')} />
}
