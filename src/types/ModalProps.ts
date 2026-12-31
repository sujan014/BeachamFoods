import type { MenuProps } from './MenuProps';

export interface ModalProps extends MenuProps {
  isOpen: boolean;
  onClose: () => void;
}
