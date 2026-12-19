import { Modal, type ModalProps } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'

export type FamilyDialogProps = ModalProps & { closeLabel: string; presentation?: 'detail' | 'standard' }
export function FamilyDialog({ closeLabel, presentation = 'detail', fullScreen, classNames, closeButtonProps, ...props }: FamilyDialogProps) {
  const mobile = useMediaQuery('(max-width: 720px)', false, { getInitialValueInEffect: false })
  if (presentation === 'standard') return <Modal {...props} fullScreen={fullScreen} classNames={classNames}
    closeButtonProps={{ ...closeButtonProps, 'aria-label': closeLabel }} />
  return <Modal {...props} fullScreen={fullScreen ?? mobile}
    classNames={(theme, parameters, context) => {
      const provided = typeof classNames === 'function' ? classNames(theme, parameters, context) : classNames
      return {
        ...provided,
        content: ['family-dialog-content', provided?.content].filter(Boolean).join(' '),
        header: ['family-dialog-header', provided?.header].filter(Boolean).join(' '),
        title: ['family-dialog-title', provided?.title].filter(Boolean).join(' '),
        close: ['family-dialog-close', provided?.close].filter(Boolean).join(' '),
      }
    }}
    closeButtonProps={{ ...closeButtonProps, 'aria-label': closeLabel }} />
}
