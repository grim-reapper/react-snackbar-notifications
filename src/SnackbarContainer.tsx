import React from 'react';
import { Position, SnackbarItemProps } from './types';
import SnackbarItem from './SnackbarItem';

interface SnackbarContainerProps {
  notifications: SnackbarItemProps[];
  onClose: (id: string) => void;
  position: Position;
}

const positionStyles: Record<Position, React.CSSProperties> = {
  'top-left': { top: 20, left: 20 },
  'top-right': { top: 20, right: 20 },
  'bottom-left': { bottom: 20, left: 20 },
  'bottom-right': { bottom: 20, right: 20 },
  'top-center': { top: 20, left: '50%', transform: 'translateX(-50%)' },
  'bottom-center': { bottom: 20, left: '50%', transform: 'translateX(-50%)' },
};

const SnackbarContainer: React.FC<SnackbarContainerProps> = ({ notifications, onClose, position }) => {
  const containerStyle: React.CSSProperties = {
    position: 'fixed',
    zIndex: 1000,
    pointerEvents: 'none', // Container doesn't handle events, individual items do
    ...positionStyles[position],
  };

  const itemContainerStyle: React.CSSProperties = {
    pointerEvents: 'auto', // Allow mouse events for individual snackbar items
  };

  return (
    <div style={containerStyle}>
      {notifications.map((notification) => (
        <div key={notification.id} style={itemContainerStyle}>
          <SnackbarItem {...notification} onClose={onClose} />
        </div>
      ))}
    </div>
  );
};

export default SnackbarContainer;