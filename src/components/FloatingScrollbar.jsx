import React, { useEffect, useState, useRef } from 'react';

export default function FloatingScrollbar() {
  const [thumbTop, setThumbTop] = useState(0);
  const [thumbHeight, setThumbHeight] = useState(60);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = useRef(0);
  const startScrollTop = useRef(0);

  useEffect(() => {
    const updateScrollbar = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;

      if (scrollHeight <= clientHeight) {
        setThumbHeight(0);
        return;
      }

      // Proportional thumb height (minimum 40px, maximum 220px)
      const ratio = clientHeight / scrollHeight;
      const calculatedHeight = Math.max(36, Math.min(ratio * clientHeight, 220));
      setThumbHeight(calculatedHeight);

      // Available vertical space for thumb
      const maxScroll = scrollHeight - clientHeight;
      const maxThumbTop = clientHeight - calculatedHeight;
      const currentThumbTop = (scrollTop / maxScroll) * maxThumbTop;
      setThumbTop(currentThumbTop);
    };

    window.addEventListener('scroll', updateScrollbar, { passive: true });
    window.addEventListener('resize', updateScrollbar, { passive: true });
    updateScrollbar();

    return () => {
      window.removeEventListener('scroll', updateScrollbar);
      window.removeEventListener('resize', updateScrollbar);
    };
  }, []);

  // Handle Dragging
  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    dragStartY.current = e.clientY;
    startScrollTop.current = window.scrollY || document.documentElement.scrollTop;
    document.body.style.userSelect = 'none';

    const onMouseMove = (moveEvent) => {
      const deltaY = moveEvent.clientY - dragStartY.current;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const maxScroll = scrollHeight - clientHeight;
      const maxThumbTop = clientHeight - thumbHeight;

      if (maxThumbTop <= 0) return;
      const scrollDelta = (deltaY / maxThumbTop) * maxScroll;
      window.scrollTo(0, startScrollTop.current + scrollDelta);
    };

    const onMouseUp = () => {
      setIsDragging(false);
      document.body.style.userSelect = '';
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  if (thumbHeight === 0) return null;

  return (
    <div className={`floating-scrollbar-track ${isDragging ? 'dragging' : ''}`} aria-hidden="true">
      <div
        className="floating-scrollbar-thumb"
        style={{
          height: `${thumbHeight}px`,
          transform: `translate3d(0, ${thumbTop}px, 0)`
        }}
        onMouseDown={handleMouseDown}
      />
    </div>
  );
}
