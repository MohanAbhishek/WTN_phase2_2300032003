import React, { useEffect, useRef } from 'react';

/**
 * Exercise 1: Higher Order Component (HOC) named withLogger.
 * Wraps any component to log its mount, prop/render updates, and unmount lifecycle events
 * to both the browser console and an optional onLog callback for live UI inspection.
 */
function withLogger(WrappedComponent, componentLabel) {
  const displayName =
    componentLabel || WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithLoggerComponent(props) {
    const { onLog, ...restProps } = props;
    const renderCount = useRef(0);
    renderCount.current += 1;

    useEffect(() => {
      const mountMsg = `[withLogger] ${displayName} MOUNTED (props keys: ${Object.keys(restProps).join(', ') || 'none'})`;
      console.log(mountMsg);
      if (onLog) onLog(mountMsg);

      return () => {
        const unmountMsg = `[withLogger] ${displayName} UNMOUNTED`;
        console.log(unmountMsg);
        if (onLog) onLog(unmountMsg);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
      if (renderCount.current > 1) {
        const updateMsg = `[withLogger] ${displayName} UPDATED (render #${renderCount.current})`;
        console.log(updateMsg);
        if (onLog) onLog(updateMsg);
      }
    });

    return (
      <div className="hoc-wrapper">
        <div className="hoc-ribbon">
          <span>Wrapped with <code>withLogger({displayName})</code></span>
          <span>Renders: {renderCount.current}</span>
        </div>
        <WrappedComponent {...restProps} />
      </div>
    );
  }

  WithLoggerComponent.displayName = `withLogger(${displayName})`;
  return WithLoggerComponent;
}

export default withLogger;
