import React, { useState, useEffect } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { Icon } from "@iconify/react";
import { Link } from "./types";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSave: (link: Omit<Link, "id"> & { id?: string }) => void;
    initialLink?: Link;
}

const DockLinkModal: React.FC<Props> = ({ isOpen, onClose, onSave, initialLink }) => {
    const intl = useIntl();
    const [url, setUrl] = useState(initialLink?.url || "");
    const [name, setName] = useState(initialLink?.name || "");
    const [iconUrl, setIconUrl] = useState(initialLink?.icon || "");

    useEffect(() => {
        if (isOpen) {
            setUrl(initialLink?.url || "");
            setName(initialLink?.name || "");
            setIconUrl(initialLink?.icon || "");
        }
    }, [isOpen, initialLink]);

    // Auto-fetch icon and name when URL changes
    useEffect(() => {
        if (!url) return;

        const timer = setTimeout(() => {
            // Only auto-fetch if we don't have a custom icon set (or if it's the default/previous one)
            // For now, just always try to fetch a high-res favicon from Google
            const domain = url.replace(/^(?:https?:\/\/)?(?:www\.)?/i, "").split("/")[0];
            if (domain && !iconUrl) {
                const newIconUrl = `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=http://${domain}&size=128`;
                setIconUrl(newIconUrl);

                // Try to guess name from domain if empty
                if (!name) {
                    const namePart = domain.split(".")[0];
                    setName(namePart.charAt(0).toUpperCase() + namePart.slice(1));
                }
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [url]);

    const handleSave = () => {
        onSave({
            id: initialLink?.id, // Keep ID if editing
            url,
            name,
            icon: iconUrl,
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="Modal-container" onClick={onClose}>
            <div className="Modal" onClick={(e) => e.stopPropagation()}>
                <h2>
                    {initialLink ? (
                        <FormattedMessage id="plugins.dock.editLink" defaultMessage="Edit Link" />
                    ) : (
                        <FormattedMessage id="plugins.dock.addLink" defaultMessage="Add Link" />
                    )}
                </h2>

                <div className="input-group">
                    <label>URL</label>
                    <input
                        type="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://example.com"
                        autoFocus
                    />
                </div>

                <div className="input-group">
                    <label>Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Example"
                    />
                </div>

                <div className="input-group">
                    <label>Icon Source</label>
                    <select
                        value={iconUrl.startsWith("http") && !iconUrl.includes("gstatic") && !iconUrl.includes("duckduckgo") && !iconUrl.includes("favicone") ? "custom" :
                            iconUrl.includes("duckduckgo") ? "duckduckgo" :
                                iconUrl.includes("favicone") ? "favicone" :
                                    iconUrl.startsWith("feather:") ? "iconify" : "google"}
                        onChange={(e) => {
                            const value = e.target.value;
                            const domain = url.replace(/^(?:https?:\/\/)?(?:www\.)?/i, "").split("/")[0];

                            if (value === "google" && domain) {
                                setIconUrl(`https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=http://${domain}&size=256`);
                            } else if (value === "duckduckgo" && domain) {
                                setIconUrl(`https://icons.duckduckgo.com/ip3/${domain}.ico`);
                            } else if (value === "favicone" && domain) {
                                setIconUrl(`https://favicone.com/${domain}?s=256`);
                            } else if (value === "custom") {
                                setIconUrl("");
                            } else if (value === "iconify") {
                                setIconUrl("feather:");
                            }
                        }}
                    >
                        <option value="google">Google (High Res)</option>
                        <option value="duckduckgo">DuckDuckGo</option>
                        <option value="favicone">Favicone (High Res)</option>
                        <option value="custom">Custom URL</option>
                        <option value="iconify">Icon Name (Feather)</option>
                    </select>
                </div>

                <div className="input-group">
                    <label>Icon Value</label>
                    <div className="icon-preview-container">
                        {iconUrl ? (
                            iconUrl.startsWith("feather:") ? (
                                <div className="icon-preview"><Icon icon={iconUrl} /></div>
                            ) : (
                                <img src={iconUrl} alt="Icon preview" className="icon-preview" />
                            )
                        ) : (
                            <div className="icon-placeholder">
                                <Icon icon="feather:globe" />
                            </div>
                        )}
                        <input
                            type="text"
                            value={iconUrl}
                            onChange={(e) => setIconUrl(e.target.value)}
                            placeholder={iconUrl.startsWith("feather:") ? "feather:activity" : "https://example.com/icon.png"}
                            className="icon-url-input"
                        />
                    </div>
                </div>

                <div className="modal-actions">
                    <button className="button button--secondary" onClick={onClose}>
                        Cancel
                    </button>
                    <button className="button button--primary" onClick={handleSave} disabled={!url}>
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DockLinkModal;
