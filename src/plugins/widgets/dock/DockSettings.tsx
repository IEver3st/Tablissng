import React, { FC, useMemo, useState, useCallback } from "react";
import { FormattedMessage } from "react-intl";
import { Icon } from "@iconify/react";
import { Props, defaultData, defaultCache, Data, Link, DockEffect } from "./types";
import DockLinkModal from "./DockLinkModal";
import Toggle from "../../../views/shared/Toggle";
import "./DockSettings.sass";

const DockSettings: FC<Props> = ({ data = defaultData, setData, cache = defaultCache, setCache }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLink, setEditingLink] = useState<Link | undefined>(undefined);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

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

  // Drag and drop handlers
  const handleDragStart = useCallback((e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", index.toString());
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverIndex(index);
  }, []);

  const handleDragEnd = useCallback(() => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    const dragIndex = draggedIndex;
    
    if (dragIndex === null || dragIndex === dropIndex) {
      handleDragEnd();
      return;
    }

    const newLinks = [...data.links];
    const [draggedItem] = newLinks.splice(dragIndex, 1);
    newLinks.splice(dropIndex, 0, draggedItem);
    
    setData({ ...data, links: newLinks, sortBy: "none" });
    handleDragEnd();
  }, [draggedIndex, data, setData]);

  const handleAddLink = (newLink: Omit<Link, "id">) => {
    const linkWithId: Link = {
      ...newLink,
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
    };
    setData({ ...data, links: [...data.links, linkWithId] });
  };

  const handleUpdateLink = (updatedLink: Link) => {
    const newLinks = data.links.map((link) =>
      link.id === updatedLink.id ? updatedLink : link
    );
    setData({ ...data, links: newLinks });
  };

  const handleDeleteLink = (id: string) => {
    if (confirm("Are you sure you want to remove this link?")) {
      const newLinks = data.links.filter((link) => link.id !== id);
      setData({ ...data, links: newLinks });
    }
  };

  const openAddModal = () => {
    setEditingLink(undefined);
    setIsModalOpen(true);
  };

  const openEditModal = (link: Link) => {
    setEditingLink(link);
    setIsModalOpen(true);
  };

  return (
    <div className="DockSettings">
      <div className="link-grid">
        {sortedLinks.map((link, index) => (
          <div 
            key={link.id} 
            className={`link-card ${draggedIndex === index ? 'dragging' : ''} ${dragOverIndex === index ? 'drag-over' : ''}`}
            onClick={() => openEditModal(link)}
            draggable={data.sortBy === "none"}
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            onDrop={(e) => handleDrop(e, index)}
          >
            <div className="drag-handle" title="Drag to reorder">
              <Icon icon="feather:menu" />
            </div>
            {link.icon ? (
              <img src={link.icon} alt={link.name} className="icon" />
            ) : (
              <div className="icon icon-placeholder">
                <Icon icon="feather:globe" />
              </div>
            )}
            <div className="name">{link.name || new URL(link.url).hostname}</div>

            <div className="actions" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => handleDeleteLink(link.id!)} title="Remove">
                <Icon icon="feather:trash-2" />
              </button>
            </div>
          </div>
        ))}

        <button className="add-link-card" onClick={openAddModal}>
          <Icon icon="feather:plus" />
          <span>Add Link</span>
        </button>
      </div>

      <DockLinkModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={(link) => {
          if (editingLink && link.id) {
            handleUpdateLink(link as Link);
          } else {
            handleAddLink(link);
          }
        }}
        initialLink={editingLink}
      />

      <hr />

      <h3><FormattedMessage id="plugins.dock.appearance" defaultMessage="Appearance" /></h3>

      <div className="settings-grid">
        <label>
          <FormattedMessage id="plugins.dock.iconSize" defaultMessage="Icon Size" />
          <input
            type="range"
            min="32"
            max="80"
            value={data.iconSize || 48}
            onChange={(e) => setData({ ...data, iconSize: Number(e.target.value) })}
          />
          <span className="range-value">{data.iconSize || 48}px</span>
        </label>

        <label>
          <FormattedMessage id="plugins.dock.iconSpacing" defaultMessage="Icon Spacing" />
          <input
            type="range"
            min="0"
            max="24"
            value={data.iconSpacing ?? 8}
            onChange={(e) => setData({ ...data, iconSpacing: Number(e.target.value) })}
          />
          <span className="range-value">{data.iconSpacing ?? 8}px</span>
        </label>

        <label>
          <FormattedMessage id="plugins.dock.borderRadius" defaultMessage="Corner Radius" />
          <input
            type="range"
            min="0"
            max="32"
            value={data.dockRadius ?? 16}
            onChange={(e) => setData({ ...data, dockRadius: Number(e.target.value) })}
          />
          <span className="range-value">{data.dockRadius ?? 16}px</span>
        </label>

        <label>
          <FormattedMessage id="plugins.dock.blur" defaultMessage="Blur Amount" />
          <input
            type="range"
            min="0"
            max="40"
            value={data.dockBlur ?? 20}
            onChange={(e) => setData({ ...data, dockBlur: Number(e.target.value) })}
          />
          <span className="range-value">{data.dockBlur ?? 20}px</span>
        </label>
      </div>

      <div className="settings-row">
        <label>
          <FormattedMessage id="plugins.dock.theme" defaultMessage="Theme" />
          <select
            value={data.dockTheme || "dark"}
            onChange={(e) => setData({ ...data, dockTheme: e.target.value as "dark" | "light" | "auto" })}
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
            <option value="auto">Auto (Translucent)</option>
          </select>
        </label>

        <label>
          <FormattedMessage id="plugins.dock.hoverEffect" defaultMessage="Hover Effect" />
          <select
            value={data.hoverEffect || "magnify"}
            onChange={(e) => setData({ ...data, hoverEffect: e.target.value as DockEffect })}
          >
            <option value="magnify">Magnify (macOS)</option>
            <option value="bounce">Bounce</option>
            <option value="glow">Glow</option>
            <option value="none">None</option>
          </select>
        </label>
      </div>

      {data.hoverEffect === "magnify" && (
        <label>
          <FormattedMessage id="plugins.dock.maxMagnification" defaultMessage="Max Magnification" />
          <input
            type="range"
            min="1"
            max="2"
            step="0.1"
            value={data.maxMagnification ?? 1.4}
            onChange={(e) => setData({ ...data, maxMagnification: Number(e.target.value) })}
          />
          <span className="range-value">{(data.maxMagnification ?? 1.4).toFixed(1)}x</span>
        </label>
      )}

      <div className="toggle-group">
        <Toggle
          checked={data.showLabels ?? true}
          onChange={(checked) => setData({ ...data, showLabels: checked })}
          label={<FormattedMessage id="plugins.dock.showLabels" defaultMessage="Show Labels" />}
        />

        <Toggle
          checked={data.autoHide ?? false}
          onChange={(checked) => setData({ ...data, autoHide: checked })}
          label={<FormattedMessage id="plugins.dock.autoHide" defaultMessage="Auto-hide Dock" />}
        />
      </div>

      <hr />

      <h3><FormattedMessage id="plugins.dock.behavior" defaultMessage="Behavior" /></h3>

      <label>
        <FormattedMessage
          id="plugins.links.sortBy"
          defaultMessage="Sort links by"
        />
        <select
          value={data.sortBy}
          onChange={(event) =>
            setData({ ...data, sortBy: event.target.value as Data["sortBy"] })
          }
        >
          <option value="none">Manual order (drag to reorder)</option>
          <option value="name">Name</option>
          <option value="lastUsed">Most recently used</option>
        </select>
      </label>

      <Toggle
        checked={data.linkOpenStyle}
        onChange={(checked) => setData({ ...data, linkOpenStyle: checked })}
        label={
          <FormattedMessage
            id="plugins.links.openInANewTab"
            defaultMessage="Links open in a new tab"
          />
        }
      />
    </div>
  );
};

export default DockSettings;
