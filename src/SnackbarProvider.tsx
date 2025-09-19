import React, { createContext, useContext, useState, useCallback } from 'react';
import { SnackbarProviderProps, SnackbarOptions, SnackbarItemProps, Position } from './types';
import SnackbarContainer from './SnackbarContainer';

interface SnackbarContextType {
  show: (options: SnackbarOptions) => string;
  hide: (id: string) => void;
  update: (id: string, options: SnackbarOptions) => void;
}

const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined);

export const useSnackbarContext = () => {
  const context = useContext(SnackbarContext);
  if (!context) throw new Error('useSnackbarContext must be used within SnackbarProvider');
  return context;
};

const SnackbarProvider: React.FC<SnackbarProviderProps> = ({ children, defaultOptions = {} }) => {
  const [notifications, setNotifications] = useState<SnackbarItemProps[]>([]);

  const hide = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const show = useCallback((options: SnackbarOptions) => {
    const id = Date.now().toString();
    setNotifications((prev) => [...prev, { id, ...defaultOptions, ...options, onClose: hide } as SnackbarItemProps]);
    return id;
  }, [defaultOptions, hide]);

  const update = useCallback((id: string, options: SnackbarOptions) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, ...options, onClose: hide }
          : notification
      )
    );
  }, [hide]);

  // Group notifications by position
  const notificationsByPosition = notifications.reduce((acc, notification) => {
    const position = notification.position || 'top-right';
    if (!acc[position]) {
      acc[position] = [];
    }
    acc[position].push(notification);
    return acc;
  }, {} as Record<Position, SnackbarItemProps[]>);

  return (
    <SnackbarContext.Provider value={{ show, hide, update }}>
      {children}
      {Object.entries(notificationsByPosition).map(([position, positionNotifications]) => (
        <SnackbarContainer
          key={position}
          notifications={positionNotifications}
          onClose={hide}
          position={position as Position}
        />
      ))}
    </SnackbarContext.Provider>
  );
};

export default SnackbarProvider;