import { type ModalProps } from '@mantine/core';
export type FamilyDialogProps = ModalProps & {
    closeLabel: string;
    presentation?: 'detail' | 'standard';
};
export declare function FamilyDialog({ closeLabel, presentation, fullScreen, classNames, closeButtonProps, ...props }: FamilyDialogProps): import("react").JSX.Element;
