import React from "react";
import { WidgetDisplay, WidgetPosition } from "../../db/state";
import { setWidgetDisplay } from "../../db/action";
import FloatingSaveButton from '../shared/FloatingSaveButton';

interface WidgetProps extends WidgetDisplay {
  id: string;
  children: React.ReactNode;
}

const Widget: React.FC<WidgetProps> = ({
  id,
  children,
  colour,
  fontFamily,
  fontSize = 24,
  scale = 1,
  rotation = 0,
  textOutline,
  textOutlineStyle = "basic",
  textOutlineSize = 1,
  textOutlineColor = "#000000",
  fontWeight,
  fontStyle,
  textDecoration,
  position,
  x = window.innerWidth / 2,
  y = window.innerHeight / 2,
  xPercent = 50,
  yPercent = 50,
  isEditingPosition = false,
  customClass
}) => {
  const widgetRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [dragStart, setDragStart] = React.useState({ x: 0, y: 0 });
  const [offset, setOffset] = React.useState({ x, y });
  const [width, setWidth] = React.useState<number | null>(null);
  const [height, setHeight] = React.useState<number | null>(null);

  // Calculate pixel position from percentage, accounting for widget dimensions
  const getPixelPosition = React.useCallback(() => {
    if (xPercent !== undefined && yPercent !== undefined) {
      // Calculate available space accounting for widget dimensions
      const availableWidth = window.innerWidth - (width || 0);
      const availableHeight = window.innerHeight - (height || 0);

      // Use percentage of available space to prevent edge misalignment
      const pixelX = Math.max(0, Math.min((xPercent / 100) * availableWidth, availableWidth));
      const pixelY = Math.max(0, Math.min((yPercent / 100) * availableHeight, availableHeight));

      return { x: pixelX, y: pixelY };
    }

    // Fall back to pixel coordinates
    return { x: x || 0, y: y || 0 };
  }, [x, y, xPercent, yPercent, width, height]);

  // Migration: Convert existing pixel coordinates to percentages if needed
  React.useEffect(() => {
    if (position === "free" && xPercent === undefined && yPercent === undefined && x !== undefined && y !== undefined && width !== null && height !== null) {
      // This is an existing widget without percentage coordinates, migrate it
      const availableWidth = window.innerWidth - width;
      const availableHeight = window.innerHeight - height;
      const newXPercent = availableWidth > 0 ? (x / availableWidth) * 100 : 0;
      const newYPercent = availableHeight > 0 ? (y / availableHeight) * 100 : 0;

      setWidgetDisplay(id, {
        xPercent: newXPercent,
        yPercent: newYPercent
      });
    }
  }, [position, x, y, xPercent, yPercent, id, width, height]);

  // Update offset when window size changes or percentage changes
  React.useEffect(() => {
    if (position === "free") {
      const pixelPos = getPixelPosition();
      setOffset(pixelPos);
    }
  }, [position, getPixelPosition]);

  React.useEffect(() => {
    if (position === "free" && widgetRef.current && (!width || !height)) {
      setWidth(widgetRef.current.offsetWidth);
      setHeight(widgetRef.current.offsetHeight);
    }
  }, [position, width, height]);

  const handleDragStart = (e: React.MouseEvent) => {
    if (!widgetRef.current || !isEditingPosition || position !== "free") return;

    e.preventDefault();
    const rect = widgetRef.current.getBoundingClientRect();
    setIsDragging(true);
    setDragStart({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const [contextMenu, setContextMenu] = React.useState<{ x: number; y: number; visible: boolean } | null>(null);
  const [snapLines, setSnapLines] = React.useState<{ x?: number; y?: number } | null>(null);

  React.useEffect(() => {
    const handleClick = () => setContextMenu(null);
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  const handleContextMenu = (e: React.MouseEvent) => {
    if (!isEditingPosition) return;
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, visible: true });
  };

  const alignWidget = (alignment: "center" | "left" | "right" | "top" | "bottom" | "middle") => {
    if (!width || !height) return;
    let newX = offset.x;
    let newY = offset.y;

    if (alignment === "center") newX = (window.innerWidth - width) / 2;
    if (alignment === "left") newX = 0;
    if (alignment === "right") newX = window.innerWidth - width;
    if (alignment === "middle") newY = (window.innerHeight - height) / 2;
    if (alignment === "top") newY = 0;
    if (alignment === "bottom") newY = window.innerHeight - height;

    const availableWidth = window.innerWidth - width;
    const availableHeight = window.innerHeight - height;
    const newXPercent = availableWidth > 0 ? (newX / availableWidth) * 100 : 0;
    const newYPercent = availableHeight > 0 ? (newY / availableHeight) * 100 : 0;

    setOffset({ x: newX, y: newY });
    setWidgetDisplay(id, {
      position: "free",
      x: newX,
      y: newY,
      xPercent: newXPercent,
      yPercent: newYPercent,
      isEditingPosition: true
    });
    setContextMenu(null);
  };

  const handleDrag = React.useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    let newX = e.clientX - dragStart.x;
    let newY = e.clientY - dragStart.y;

    // Snap logic
    const snapThreshold = 20;
    const centerX = (window.innerWidth - (width || 0)) / 2;
    const centerY = (window.innerHeight - (height || 0)) / 2;

    let snappedX = false;
    let snappedY = false;

    if (Math.abs(newX - centerX) < snapThreshold) {
      newX = centerX;
      snappedX = true;
    }
    if (Math.abs(newY - centerY) < snapThreshold) {
      newY = centerY;
      snappedY = true;
    }

    setSnapLines({ x: snappedX ? window.innerWidth / 2 : undefined, y: snappedY ? window.innerHeight / 2 : undefined });

    // Constrain to viewport bounds
    const constrainedX = Math.max(0, Math.min(newX, window.innerWidth - (width || 0)));
    const constrainedY = Math.max(0, Math.min(newY, window.innerHeight - (height || 0)));

    // Convert pixel coordinates to percentages based on available space
    const availableWidth = window.innerWidth - (width || 0);
    const availableHeight = window.innerHeight - (height || 0);
    const newXPercent = availableWidth > 0 ? (constrainedX / availableWidth) * 100 : 0;
    const newYPercent = availableHeight > 0 ? (constrainedY / availableHeight) * 100 : 0;

    setOffset({ x: constrainedX, y: constrainedY });
    setWidgetDisplay(id, {
      position: "free",
      x: constrainedX,
      y: constrainedY,
      xPercent: newXPercent,
      yPercent: newYPercent
    });
  }, [isDragging, dragStart, id, width, height]);

  React.useEffect(() => {
    if (!isDragging) {
      setSnapLines(null);
      return;
    }

    document.addEventListener('mousemove', handleDrag);
    const stopDragging = () => setIsDragging(false);
    document.addEventListener('mouseup', stopDragging);

    return () => {
      document.removeEventListener('mousemove', handleDrag);
      document.removeEventListener('mouseup', stopDragging);
    };
  }, [isDragging, handleDrag]);

  // Handle window resize to maintain relative positioning
  React.useEffect(() => {
    if (position !== "free") return;

    const handleResize = () => {
      const pixelPos = getPixelPosition();
      setOffset(pixelPos);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [position, getPixelPosition]);

  const styles: React.CSSProperties = {
    position: position === "free" ? "absolute" : "relative",
    color: colour,
    fontFamily,
    fontSize: `${fontSize}px`,
    fontWeight,
    fontStyle,
    textDecoration,
    transform: `scale(${scale}) rotate(${rotation}deg)`,
    ...(position === "free" && {
      left: `${offset.x}px`,
      top: `${offset.y}px`,
      width: width ? `${width}px` : 'auto',
      whiteSpace: 'nowrap',
      ...(isEditingPosition && {
        cursor: isDragging ? "grabbing" : "grab",
        userSelect: "none",
        touchAction: "none",
      })
    })
  };

  const handleSave = () => {
    setIsDragging(false);

    // Convert current pixel position to percentages based on available space
    const availableWidth = window.innerWidth - (width || 0);
    const availableHeight = window.innerHeight - (height || 0);
    const newXPercent = availableWidth > 0 ? (offset.x / availableWidth) * 100 : 0;
    const newYPercent = availableHeight > 0 ? (offset.y / availableHeight) * 100 : 0;

    setWidgetDisplay(id, {
      position: "free",
      x: offset.x,
      y: offset.y,
      xPercent: newXPercent,
      yPercent: newYPercent,
      isEditingPosition: false
    });
  };

  let classNames = `Widget ${fontWeight ? "weight-override" : ""}`;
  if (customClass) {
    classNames += ` ${customClass}`;
  }
  if (isEditingPosition) {
    classNames += ' drag-selected';
  }

  const renderContent = () => {
    const outlineStyle = textOutline ? (textOutlineStyle ?? "basic") : null;

    return (
      <div
        ref={widgetRef}
        className={classNames}
        style={styles}
        onMouseDown={handleDragStart}
        onContextMenu={handleContextMenu}
      >
        {textOutline && outlineStyle === "basic" ? (
          <div style={{
            textShadow: `
              -1px -1px 0 ${textOutlineColor},
              1px -1px 0 ${textOutlineColor},
              -1px 1px 0 ${textOutlineColor},
              1px 1px 0 ${textOutlineColor}
            `
          }}>
            {children}
          </div>
        ) : textOutline && outlineStyle === "advanced" ? (
          <>
            <span style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              color: textOutlineColor,
              zIndex: 0,
              WebkitTextStroke: `${textOutlineSize * 2}px ${textOutlineColor}`,
            }}>
              {children}
            </span>
            <span style={{ position: "relative", zIndex: 1 }}>
              {children}
            </span>
          </>
        ) : children}
      </div>
    );
  };

  return (
    <>
      {renderContent()}
      {snapLines?.x && <div style={{ position: 'fixed', left: snapLines.x, top: 0, bottom: 0, width: 1, background: '#00bcd4', zIndex: 9999 }} />}
      {snapLines?.y && <div style={{ position: 'fixed', top: snapLines.y, left: 0, right: 0, height: 1, background: '#00bcd4', zIndex: 9999 }} />}

      {contextMenu?.visible && (
        <div style={{
          position: 'fixed',
          left: contextMenu.x,
          top: contextMenu.y,
          background: '#2d2d2d',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px',
          padding: '8px',
          zIndex: 10000,
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}>
          <button className="button button--secondary" onClick={() => alignWidget("center")}>Align Center (Horiz)</button>
          <button className="button button--secondary" onClick={() => alignWidget("middle")}>Align Center (Vert)</button>
          <div style={{ height: 1, background: 'rgba(255,255,255,0.1)', margin: '4px 0' }} />
          <button className="button button--secondary" onClick={() => alignWidget("left")}>Align Left</button>
          <button className="button button--secondary" onClick={() => alignWidget("right")}>Align Right</button>
          <button className="button button--secondary" onClick={() => alignWidget("top")}>Align Top</button>
          <button className="button button--secondary" onClick={() => alignWidget("bottom")}>Align Bottom</button>
        </div>
      )}

      {isEditingPosition && <FloatingSaveButton onClick={handleSave} />}
    </>
  );
};

export default Widget;
