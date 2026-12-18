import { type ModalProps } from '@mantine/core';
export type FamilyDialogProps = ModalProps & {
    closeLabel: string;
};
export declare function FamilyDialog({ closeLabel, fullScreen, classNames, closeButtonProps, ...props }: FamilyDialogProps): import("react").JSX.Element;
