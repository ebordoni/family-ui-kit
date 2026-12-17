import { Group, Loader, Stack } from '@mantine/core'
import type { ReactNode } from 'react'
import { FamilyAlert } from './FamilyAlert'
import { FamilyButton } from './FamilyButton'

export type FamilyStateProps = { loading?: boolean; loadingLabel: string; error?: ReactNode; retryLabel?: string; onRetry?: () => void }
export function FamilyState({ loading, loadingLabel, error, retryLabel, onRetry }: FamilyStateProps) {
  if (loading) return <Group justify="center" className="family-loading" role="status"><Loader size="sm" />{loadingLabel}</Group>
  if (!error) return null
  return <FamilyAlert color="red" role="alert"><Stack align="start" gap="xs">{error}{onRetry && retryLabel && <FamilyButton onClick={onRetry} variant="light" color="red">{retryLabel}</FamilyButton>}</Stack></FamilyAlert>
}
