import { Group, Text } from '@mantine/core'
import type { ReactNode } from 'react'
import { FamilyActionIcon } from './FamilyActionIcon'

export type FamilyMonthNavProps = { label: string; previousLabel: string; nextLabel: string; onPrevious: () => void; onNext: () => void; previousDisabled?: boolean; nextDisabled?: boolean; previousIcon: ReactNode; nextIcon: ReactNode }
export function FamilyMonthNav({ label, previousLabel, nextLabel, onPrevious, onNext, previousDisabled, nextDisabled, previousIcon, nextIcon }: FamilyMonthNavProps) {
  return <Group justify="space-between" gap={8} wrap="nowrap" className="family-month-nav">
    <FamilyActionIcon variant="default" aria-label={previousLabel} disabled={previousDisabled} onClick={onPrevious}>{previousIcon}</FamilyActionIcon>
    <Text fw={800} className="family-month-label" aria-live="polite">{label}</Text>
    <FamilyActionIcon variant="default" aria-label={nextLabel} disabled={nextDisabled} onClick={onNext}>{nextIcon}</FamilyActionIcon>
  </Group>
}
