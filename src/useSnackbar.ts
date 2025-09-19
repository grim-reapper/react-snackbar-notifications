import React from 'react';
import { useSnackbarContext } from './SnackbarProvider';
import { SnackbarOptions } from './types';

export const useSnackbar = () => {
  const { show, hide, update } = useSnackbarContext();

  const showSuccess = (message: string | React.ReactNode, options?: Omit<SnackbarOptions, 'message' | 'type'>) =>
    show({ ...options, message, type: 'success' });

  const showError = (message: string | React.ReactNode, options?: Omit<SnackbarOptions, 'message' | 'type'>) =>
    show({ ...options, message, type: 'error' });

  const showInfo = (message: string | React.ReactNode, options?: Omit<SnackbarOptions, 'message' | 'type'>) =>
    show({ ...options, message, type: 'info' });

  const showLoading = (message: string | React.ReactNode, options?: Omit<SnackbarOptions, 'message' | 'type'>) => {
    const loadingOptions = {
      position: 'top-right' as const,
      animation: 'slide' as const,
      autoHideDuration: 0,
      ...options,
      message,
      type: 'loading' as const
    };
    return show(loadingOptions);
  };

  const promise = async <T>(
    promiseFunc: Promise<T>,
    messages: {
      loading: string | React.ReactNode;
      success: string | React.ReactNode;
      error: string | React.ReactNode;
    },
    options?: Omit<SnackbarOptions, 'message' | 'type'>
  ): Promise<T> => {
    // Show loading message with spinner
    const loadingId = showLoading(messages.loading, options);

    try {
      const result = await promiseFunc;
      // Hide loading notification and show success
      hide(loadingId);
      showSuccess(messages.success, options);
      return result;
    } catch (error) {
      // Hide loading notification and show error
      hide(loadingId);
      showError(messages.error, options);
      throw error;
    }
  };

  return { show, showSuccess, showError, showInfo, showLoading, promise };
};

export default useSnackbar;