import React, { useState, useEffect } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { UiContext } from "../../contexts/ui";
import { exportStore, importStore, resetStore } from "../../db/action";
import { useKeyPress } from "../../hooks";
import { Icon } from "@iconify/react";
import Logo from "../shared/Logo";
import Background from "./Background";
import Persist from "./Persist";
import "./Settings.sass";
import "./SelectFix.sass";
import System from "./System";
import Widgets from "./Widgets";
import CollapsibleSection from "../shared/CollapsibleSection";
import GitHubButton from "react-github-btn";
import { db } from "../../db/state";
import { useKey } from "../../lib/db/react";
import { useTheme } from "../../hooks";

const Settings: React.FC = () => {
  const { toggleSettings } = React.useContext(UiContext);
  const [settingsIconPosition] = useKey(db, "settingsIconPosition");
  const [autoHideSettings] = useKey(db, "autoHideSettings");
  const { isDark } = useTheme();
  const intl = useIntl();
  const [isHovered, setIsHovered] = useState(true);

  const settingsOnRight =
    settingsIconPosition === "bottomRight" ||
    settingsIconPosition === "topRight";

  useEffect(() => {
    setIsHovered(true);
  }, [toggleSettings]);

  const handleReset = () => {
    if (
      confirm(
        intl.formatMessage({
          id: "settings.reset.confirm",
          defaultMessage:
            "Are you sure you want to delete all of your Tabliss Continued settings? This cannot be undone.",
          description: "Confirmation message when resetting settings",
        }),
      )
    )
      resetStore();
  };

  const handleExport = () => {
    const json = exportStore();
    const url = URL.createObjectURL(
      new Blob([json], { type: "application/json" }),
    );

    const a = document.createElement("a");
    document.body.appendChild(a);
    a.style.display = "none";
    a.href = url;
    a.download = "Tabliss Continued.json";
    a.download = "Tabliss Continued.json";
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const handleImport = () => {
    const input = document.createElement("input");
    document.body.appendChild(input);
    input.style.display = "none";
    input.type = "file";
    input.addEventListener("change", function () {
      if (this.files) {
        const file = this.files[0];
        const reader = new FileReader();
        reader.addEventListener("load", (event) => {
          if (event.target && event.target.result) {
            try {
              const state = JSON.parse(event.target.result as string);
              importStore(state);
            } catch (error) {
              alert(
                `Invalid import file: ${error instanceof Error ? error.message : "Unknown error"
                }`,
              );
            }
          }
        });
        reader.readAsText(file);
      }
      document.body.removeChild(input);
    });
    input.click();
  };

  useKeyPress(toggleSettings, ["Escape"]);

  return (
    <div className="Settings">
      <a onClick={toggleSettings} className="fullscreen" />

      {autoHideSettings && (
        <div
          className="settings-hover-area"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: "330px",
            left: settingsOnRight ? "auto" : 0,
            right: settingsOnRight ? 0 : "auto",
            borderRadius: settingsOnRight ? "1rem 0 0 1rem" : "0 1rem 1rem 0",
            background: isDark
              ? "rgba(45, 45, 45, 0.25)"
              : "rgba(0, 0, 0, 0.25)",
            transition: "background 0.3s ease",
          }}
          onMouseEnter={() => setIsHovered(true)}
        />
      )}

      <div
        className="plane"
        style={{
          left: settingsOnRight ? "auto" : 0,
          right: settingsOnRight ? 0 : "auto",
          borderRadius: settingsOnRight ? "1rem 0 0 1rem" : "0 1rem 1rem 0",
          opacity: !autoHideSettings || isHovered ? 1 : 0,
          visibility: !autoHideSettings || isHovered ? "visible" : "hidden",
          transition: "opacity 0.3s ease, visibility 0.3s ease",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Logo />
        <div
          style={{
            textAlign: "center",
            margin: "-0.5rem 0 1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              background: isDark ? "#2d2d2d" : "#f0f0f0",
              padding: "0.3rem 0.8rem",
              borderRadius: "1rem",
              fontSize: "0.9rem",
              color: isDark ? "#e0e0e0" : "#666",
              fontWeight: 500,
              display: "inline-flex",
              alignItems: "center",
              gap: "0.3rem",
            }}
          >
            <Icon icon="feather:tag" style={{ fontSize: "0.9em" }} />
            Tabliss Continued v{VERSION} {DEV ? "DEV " : ""}
          </span>
        </div>
        <Background />
        <Widgets />
        <CollapsibleSection
          title={<FormattedMessage id="settings.system" defaultMessage="General Settings" />}
          defaultOpen={false}
        >
          <System />
        </CollapsibleSection>

        <CollapsibleSection
          title={<FormattedMessage id="settings.data" defaultMessage="Data Management" />}
          defaultOpen={false}
        >
          <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
            <button className="button" onClick={handleImport} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
              <Icon icon="feather:upload" />
              <FormattedMessage id="settings.import" defaultMessage="Import" />
            </button>
            <button className="button" onClick={handleExport} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
              <Icon icon="feather:download" />
              <FormattedMessage id="settings.export" defaultMessage="Export" />
            </button>
            <button className="button" onClick={handleReset} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", color: "#ff4d4d", borderColor: "#ff4d4d" }}>
              <Icon icon="feather:trash-2" />
              <FormattedMessage id="settings.reset" defaultMessage="Reset" />
            </button>
          </div>
          <p style={{ marginTop: "1rem", fontSize: "0.9rem", opacity: 0.7, textAlign: "center" }}>
            <FormattedMessage id="settings.description" defaultMessage="Manage your settings data" />
          </p>
        </CollapsibleSection>
        {/* Only relevant for the web build where IndexedDB may be evicted. Hide for extension builds to avoid confusing prompts in Firefox/Chromium. */}
        {BUILD_TARGET === "web" && <Persist />}

        <div style={{ textAlign: "center" }} className="Widget">
          <h4>
            <FormattedMessage
              id="support"
              defaultMessage="Support Tabliss Continued"
              description="Support Tabliss Continued button text"
            />
          </h4>

          {React.useMemo(
            () => (
              <div
                style={{
                  marginTop: "14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  width: "100%",
                }}
              >
                <div style={{ width: "100%" }}>
                  <GitHubButton
                    href="https://github.com/BookCatKid/TablissNG"
                    data-icon="octicon-repo"
                    data-size="large"
                    data-show-count="false"
                    data-color-scheme={isDark ? "dark" : "light"}
                    aria-label="Open repository BookCatKid/Tabliss Continued on GitHub"
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.4rem",
                        width: "100%",
                      }}
                    >
                      <Icon icon="feather:code" />{" "}
                      <FormattedMessage
                        id="settings.support.contribute"
                        defaultMessage="Contribute to the project!"
                        description="Call to action to contribute to the project"
                      />
                    </span>
                  </GitHubButton>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    width: "100%",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <GitHubButton
                      href="https://github.com/BookCatKid/TablissNG/subscription"
                      data-icon="octicon-eye"
                      data-size="large"
                      data-show-count="true"
                      data-color-scheme={isDark ? "dark" : "light"}
                      aria-label="Watch BookCatKid/Tabliss Continued on GitHub"
                    >
                      <FormattedMessage
                        id="settings.github.watch"
                        defaultMessage="Watch"
                        description="GitHub Watch button text"
                      />
                    </GitHubButton>
                  </div>

                  <div style={{ flex: 1 }}>
                    <GitHubButton
                      href="https://github.com/BookCatKid/TablissNG"
                      data-icon="octicon-star"
                      data-size="large"
                      data-show-count="true"
                      data-color-scheme={isDark ? "dark" : "light"}
                      aria-label="Star BookCatKid/Tabliss Continued on GitHub"
                    >
                      <FormattedMessage
                        id="settings.github.star"
                        defaultMessage="Star"
                        description="GitHub Star button text"
                      />
                    </GitHubButton>
                  </div>
                </div>
              </div>
            ),
            [isDark],
          )}
        </div>

        <FormattedMessage
          id="settings.translationCredits"
          description="Give yourself some credit :)"
          defaultMessage=" "
          tagName="p"
        />
      </div>
    </div>
  );
};

export default React.memo(Settings);
