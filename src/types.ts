import { ReactNode } from 'react';

export type SnackbarType = 'success' | 'error' | 'info' | 'loading';

export type Position =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-center'
  | 'bottom-center';

export type Animation = 'slide' | 'fade' | 'slide-from-top' | 'slide-from-bottom' | 'slide-from-left' | 'slide-from-right';

export interface Theme {
  backgroundColor?: string;
  textColor?: string;
  borderRadius?: string;
  fontFamily?: string;
}

export interface SnackbarOptions {
  id?: string;
  type?: SnackbarType;
  message: string | React.ReactNode;
  autoHideDuration?: number;
  position?: Position;
  animation?: Animation;
  theme?: Theme;
  showProgressBar?: boolean;
  showCloseIcon?: boolean;
  icon?: React.ReactNode;
  closeIcon?: React.ReactNode;
  className?: string;
  onShow?: () => void;
  onClose?: () => void;
  onHide?: () => void;
}

export interface SnackbarItemProps extends Omit<SnackbarOptions, 'onClose'> {
  id: string;
  onClose: (id: string) => void;
  onUserClose?: () => void;
}

export interface SnackbarProviderProps {
  children: React.ReactNode;
  defaultOptions?: Partial<SnackbarOptions>;
}