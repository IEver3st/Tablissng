import React, { useState } from "react";
import { Icon } from "./index";

interface Props {
    title: React.ReactNode;
    children: React.ReactNode;
    defaultOpen?: boolean;
    className?: string;
}

const CollapsibleSection: React.FC<Props> = ({ title, children, defaultOpen = false, className = "" }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className={`CollapsibleSection ${className}`} style={{ marginBottom: "1rem", border: "1px solid rgba(128, 128, 128, 0.2)", borderRadius: "8px", overflow: "hidden" }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "1rem",
                    background: "rgba(128, 128, 128, 0.05)",
                    border: "none",
                    cursor: "pointer",
                    color: "inherit",
                    fontSize: "1rem",
                    fontWeight: 500,
                    textAlign: "left"
                }}
            >
                <span>{title}</span>
                <Icon name={isOpen ? "chevron-up" : "chevron-down"} />
            </button>
            {isOpen && (
                <div style={{ padding: "1rem", borderTop: "1px solid rgba(128, 128, 128, 0.1)" }}>
                    {children}
                </div>
            )}
        </div>
    );
};

export default CollapsibleSection;
