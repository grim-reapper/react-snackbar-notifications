import React, { useEffect, useState } from 'react';
import { SnackbarItemProps } from './types';

const SnackbarItem: React.FC<SnackbarItemProps> = ({
  id,
  type = 'info',
  message,
  autoHideDuration = 4000,
  position = 'top-right',
  animation = 'slide',
  theme = {},
  showProgressBar = true,
  showCloseIcon = true,
  icon,
  closeIcon,
  className = '',
  onShow,
  onClose: onUserClose,
  onHide,
  onClose,
}) => {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    setVisible(true);
    onShow?.(); // Call onShow callback

    let startTime = Date.now();
    let animationFrame: number;

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, autoHideDuration - elapsed);
      const progressPercent = (remaining / autoHideDuration) * 100;
      setProgress(progressPercent);

      if (remaining > 0) {
        animationFrame = requestAnimationFrame(updateProgress);
      }
    };

    if (showProgressBar && autoHideDuration > 0) {
      animationFrame = requestAnimationFrame(updateProgress);
    }

    let timer: NodeJS.Timeout;
    if (autoHideDuration > 0) {
      timer = setTimeout(() => {
        setVisible(false);
        onUserClose?.(id); // Call onClose callback before hiding
        setTimeout(() => {
          onHide?.(); // Call onHide callback after animation
          onClose(id);
        }, 300); // Wait for animation
      }, autoHideDuration);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [id, autoHideDuration, onClose, onShow, onUserClose, onHide, showProgressBar]);

  const getDefaultIcon = (type: string) => {
    switch (type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'info': return 'ℹ️';
      case 'loading': return (
        <div style={{
          width: '16px',
          height: '16px',
          border: '2px solid currentColor',
          borderTop: '2px solid transparent',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
      );
      default: return '📢';
    }
  };

  // Add keyframes for spinner animation
  const spinnerKeyframes = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;

  const getDefaultCloseIcon = () => '✕';

  // Enhanced animation styles based on direction and position
  const getAnimationStyles = (animation: string, visible: boolean) => {
    const baseTransition = 'transform 0.3s ease, opacity 0.3s ease';

    switch (animation) {
      case 'slide-from-top':
        return {
          transform: visible ? 'translateY(0)' : 'translateY(-100%)',
          opacity: visible ? 1 : 0,
          transition: baseTransition,
        };
      case 'slide-from-bottom':
        return {
          transform: visible ? 'translateY(0)' : 'translateY(100%)',
          opacity: visible ? 1 : 0,
          transition: baseTransition,
        };
      case 'slide-from-left':
        return {
          transform: visible ? 'translateX(0)' : 'translateX(-100%)',
          opacity: visible ? 1 : 0,
          transition: baseTransition,
        };
      case 'slide-from-right':
        return {
          transform: visible ? 'translateX(0)' : 'translateX(100%)',
          opacity: visible ? 1 : 0,
          transition: baseTransition,
        };
      case 'fade':
        return {
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s ease',
        };
      default: // 'slide'
        return {
          transform: visible ? 'translateX(0)' : 'translateX(100%)',
          opacity: visible ? 1 : 0,
          transition: baseTransition,
        };
    }
  };

  const baseStyle: React.CSSProperties = {
    backgroundColor: theme.backgroundColor || (type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : type === 'loading' ? '#f39c12' : '#2196f3'),
    color: theme.textColor || '#ffffff',
    borderRadius: theme.borderRadius || '4px',
    padding: '12px 16px',
    margin: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    fontFamily: theme.fontFamily || 'inherit',
    minWidth: '300px',
    maxWidth: '500px',
    position: 'relative',
    overflow: 'hidden',
    ...getAnimationStyles(animation, visible),
  };

  const contentStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
  };

  const leftContentStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
  };

  const iconStyle: React.CSSProperties = {
    fontSize: '18px',
    flexShrink: 0,
  };

  const messageStyle: React.CSSProperties = {
    flex: 1,
    fontSize: '14px',
    lineHeight: '1.4',
  };

  const closeButtonStyle: React.CSSProperties = {
    background: 'none',
    border: 'none',
    color: 'inherit',
    cursor: 'pointer',
    fontSize: '18px',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4px',
    transition: 'background-color 0.2s',
    position: 'absolute',
    top: '6px',
    right: '8px',
    zIndex: 10,
    outline: 'none',
  };

  const progressBarStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: '3px',
    backgroundColor: 'rgba(255,255,255,0.3)',
    width: `${progress}%`,
    transition: 'width linear',
    borderRadius: '0 0 4px 4px',
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: spinnerKeyframes }} />
      <div style={baseStyle} className={className}>
        <div style={contentStyle}>
          <div style={leftContentStyle}>
            <div style={iconStyle}>
              {icon || getDefaultIcon(type)}
            </div>
            <div style={messageStyle}>
              {message}
            </div>
          </div>
          {showCloseIcon && (
            <button
              style={closeButtonStyle}
              onClick={(e) => {
                e.stopPropagation();
                setVisible(false);
                onUserClose?.(id); // Call user onClose callback
                setTimeout(() => {
                  onHide?.(); // Call onHide callback
                  onClose(id);
                }, 300);
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              {closeIcon || getDefaultCloseIcon()}
            </button>
          )}
        </div>
        {showProgressBar && <div style={progressBarStyle} />}
      </div>
    </>
  );
};

export default SnackbarItem;