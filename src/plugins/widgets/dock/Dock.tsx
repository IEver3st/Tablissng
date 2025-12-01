import React, { FC, useMemo, useEffect, useState, useCallback, useRef } from "react";
import { useKeyPress } from "../../../hooks";
import Display from "./Display";
import { Props, defaultData, defaultCache } from "./types";
import "./Dock.sass";

const Dock: FC<Props> = ({ data = defaultData, setData, cache = defaultCache }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(!data.autoHide);
  const dockRef = useRef<HTMLDivElement>(null);

  // Ensure all links have unique IDs
  useEffect(() => {
    const linksWithIds = data.links.map((link, index) => {
      if (!link.id || data.links.filter(l => l.id === link.id).length > 1) {
        return {
          ...link,
          id: Date.now().toString(36) + Math.random().toString(36).slice(2) + index
        };
      }
      return link;
    });

    if (JSON.stringify(linksWithIds) !== JSON.stringify(data.links)) {
      setData({ ...data, links: linksWithIds });
    }
  }, [data.links, setData]);

  // Auto-hide logic
  useEffect(() => {
    if (!data.autoHide) {
      setIsVisible(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const threshold = 50;
      const orientation = data.orientation || "horizontal";
      
      if (orientation === "horizontal") {
        setIsVisible(e.clientY > window.innerHeight - threshold);
      } else {
        setIsVisible(e.clientX < threshold || e.clientX > window.innerWidth - threshold);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [data.autoHide, data.orientation]);

  const handleLinkClick = useCallback((id: string) => {
    const updatedLinks = [...data.links];
    const originalIndex = updatedLinks.findIndex(link => link.id === id);

    if (originalIndex !== -1) {
      updatedLinks[originalIndex] = {
        ...updatedLinks[originalIndex],
        lastUsed: Date.now()
      };
      setData({ ...data, links: updatedLinks });
    }
  }, [data, setData]);

  const sortedLinks = useMemo(() => {
    if (data.sortBy === 'none') return data.links;

    return [...data.links].sort((a, b) => {
      switch (data.sortBy) {
        case 'name':
          return (a.name || '').localeCompare(b.name || '');
        case 'icon':
          return (a.icon || '').localeCompare(b.icon || '');
        case 'lastUsed':
          return (b.lastUsed || 0) - (a.lastUsed || 0);
        default:
          return 0;
      }
    });
  }, [data.links, data.sortBy]);

  // Calculate magnification scale for each icon based on distance from hovered icon
  const getScale = useCallback((index: number): number => {
    if (data.hoverEffect !== "magnify" || hoveredIndex === null) return 1;
    
    const distance = Math.abs(index - hoveredIndex);
    const maxMag = data.maxMagnification || 1.4;
    
    if (distance === 0) return maxMag;
    if (distance === 1) return 1 + (maxMag - 1) * 0.5;
    if (distance === 2) return 1 + (maxMag - 1) * 0.2;
    return 1;
  }, [hoveredIndex, data.hoverEffect, data.maxMagnification]);

  useKeyPress(
    ({ key }) => {
      const index = Number(key) - 1;
      if (sortedLinks[index]) {
        data.linkOpenStyle
          ? window.open(sortedLinks[index].url, "_blank")
          : window.location.assign(sortedLinks[index].url);
      }
    },
    ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
  );

  const orientation = data.orientation || "horizontal";
  const hoverEffect = data.hoverEffect || "magnify";
  const iconSpacing = data.iconSpacing ?? 8;

  return (
    <div 
      ref={dockRef}
      className={`Dock Dock--${orientation} effect-${hoverEffect} ${isVisible ? 'visible' : 'hidden'} ${data.autoHide ? 'auto-hide' : ''}`}
    >
      <div
        className="Dock-container"
        style={{
          background: data.dockTheme === "light" 
            ? "rgba(255, 255, 255, 0.65)" 
            : data.dockTheme === "dark"
            ? "rgba(30, 30, 30, 0.65)"
            : "rgba(100, 100, 100, 0.4)",
          backdropFilter: `blur(${data.dockBlur ?? 20}px)`,
          WebkitBackdropFilter: `blur(${data.dockBlur ?? 20}px)`,
          borderRadius: `${data.dockRadius ?? 16}px`,
          gap: `${iconSpacing}px`,
          flexDirection: orientation === "vertical" ? "column" : "row",
        }}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {sortedLinks.map((link, index) => {
          const scale = getScale(index);
          const baseSize = data.iconSize || 48;
          
          return (
            <div
              key={link.id}
              className={`Dock-item ${hoveredIndex === index ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredIndex(index)}
              style={{
                transform: `scale(${scale})`,
                transformOrigin: orientation === "vertical" ? "center left" : "center bottom",
                zIndex: hoveredIndex === index ? 10 : 1,
              }}
            >
              <Display
                number={index + 1}
                linkOpenStyle={data.linkOpenStyle}
                linksNumbered={false}
                customWidth={baseSize}
                customHeight={baseSize}
                cache={cache}
                onLinkClick={() => handleLinkClick(link.id)}
                showLabel={data.showLabels ?? true}
                {...link}
              />
              {data.showDividers && index < sortedLinks.length - 1 && (
                <div className="Dock-divider" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dock;
