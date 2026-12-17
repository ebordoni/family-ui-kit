import { Modal, type ModalProps } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'

export type FamilyDialogProps = ModalProps & { closeLabel: string }
export function FamilyDialog({ closeLabel, fullScreen, classNames, closeButtonProps, ...props }: FamilyDialogProps) {
  const mobile = useMediaQuery('(max-width: 720px)', false, { getInitialValueInEffect: false })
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
