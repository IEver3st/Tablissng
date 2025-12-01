import React from "react";
import { FormattedMessage } from "react-intl";
import { db } from "../../db/state";
import { useKey } from "../../lib/db/react";
import TimeZoneInput from "../shared/timeZone/TimeZoneInput";
import { useSystemTheme } from "../../hooks";
import { Icon } from "../shared";
import Toggle from "../shared/Toggle";

const positions = [
  {
    value: "topLeft",
    icon: "arrow-up-left",
  },
  {
    value: "topRight",
    icon: "arrow-up-right",
  },
  {
    value: "bottomLeft",
    icon: "arrow-down-left",
  },
  {
    value: "bottomRight",
    icon: "arrow-down-right",
  },
] as const;

const System: React.FC = () => {
  const [locale, setLocale] = useKey(db, "locale");
  const [timeZone, setTimeZone] = useKey(db, "timeZone");
  const [highlightingEnabled, setHighlightingEnabled] = useKey(db, "highlightingEnabled");
  const [hideSettingsIcon, setHideSettingsIcon] = useKey(db, "hideSettingsIcon");
  const [settingsIconPosition, setSettingsIconPosition] = useKey(db, "settingsIconPosition");
  const [themePreference, setThemePreference] = useKey(db, "themePreference");
  const [autoHideSettings, setAutoHideSettings] = useKey(db, "autoHideSettings");
  const systemIsDark = useSystemTheme();

  function setHighlighting(checked: boolean) {
    setHighlightingEnabled(checked);
    const element = document.querySelector(".Widgets") as HTMLElement;
    if (element) {
      if (checked) {
        element.style.userSelect = "auto";
      } else {
        element.style.userSelect = "none";
      }
    }
  }

  const handleThemeChange = (value: 'light' | 'dark' | 'system') => {
    setThemePreference(value);
    const isDark = value === 'system' ? systemIsDark : value === 'dark';
    document.body.className = isDark ? 'dark' : '';
  };

  return (
    <div>


      <label
        style={{
          alignItems: "center",
          display: "grid",
          gridGap: "0 0.5rem",
          gridTemplateColumns: "1fr 2fr",
          width: "100%",
          margin: 0,
        }}
      >
        <span><FormattedMessage
          id="language"
          defaultMessage="Language"
          description="Language title"
        /></span>
        <select
          value={locale}
          onChange={(event) => setLocale(event.target.value)}
        >
          <option value="ar" title="Arabic">
            العربية
          </option>
          <option value="be" title="Belorussian">
            Беларуская
          </option>
          <option value="ca-ES" title="Catalan">
            Català
          </option>
          <option value="cs" title="Czech">
            Čeština
          </option>
          <option value="de" title="German">
            Deutsch
          </option>
          <option value="el" title="Greek">
            Ελληνικά
          </option>
          <option value="en-AU" title="English (Australian)">
            English (AU)
          </option>
          <option value="en-CA" title="English (Canadian)">
            English (CA)
          </option>
          <option value="en-GB" title="English (British)">
            English (GB)
          </option>
          <option value="en" title="English (American)">
            English (US)
          </option>
          <option value="es" title="Spanish">
            Español
          </option>
          <option value="fa" title="Persian">
            پارسی
          </option>
          <option value="fr" title="French">
            Français
          </option>
          <option value="he" title="Hebrew">
            עברית
          </option>
          <option value="ga" title="Gaeilge">
            Gaeilge
          </option>
          <option value="gd" title="Scottish Gaelic">
            Gàidhlig
          </option>
          <option value="gl" title="Galician">
            Galego
          </option>
          <option value="gu" title="Gujarati">
            ગુજરાતી
          </option>
          <option value="hi" title="Hindi">
            हिन्दी
          </option>
          <option value="hu" title="Hungarian">
            Magyar
          </option>
          <option value="id" title="Indonesian">
            Indonesian
          </option>
          <option value="it" title="Italian">
            Italiano
          </option>
          <option value="ja" title="Japanese">
            日本語
          </option>
          <option value="ko" title="Korean">
            한국어
          </option>
          <option value="kp" title="North Korean">
            조선말
          </option>
          <option value="lb" title="Luxembourgish">
            Lëtzebuergesch
          </option>
          <option value="lt" title="Lithuanian">
            Lietuvių k.
          </option>
          <option value="ne" title="Nepali">
            Nepali
          </option>
          <option value="nl" title="Dutch">
            Nederlands
          </option>
          <option value="no" title="Norwegian">
            Norsk
          </option>
          <option value="pl" title="Polish">
            Polski
          </option>
          <option value="pt-BR" title="Portuguese (Brazil)">
            Português do Brasil
          </option>
          <option value="pt" title="Portuguese (Portugal)">
            Português de Portugal
          </option>
          <option value="ro" title="Romanian">
            Română
          </option>
          <option value="ru" title="Russian">
            Русский
          </option>
          <option value="sk" title="Slovak">
            Slovenčina
          </option>
          <option value="sq" title="Albanian">
            Shqip
          </option>
          <option value="sr" title="Serbian">
            Српски
          </option>
          <option value="fi" title="Finnish">
            Suomi
          </option>
          <option value="sv" title="Swedish">
            Svenska
          </option>
          <option value="ta" title="Tamil">
            தமிழ்
          </option>
          <option value="th" title="Thai">
            ไทย
          </option>
          <option value="tr" title="Turkish">
            Türkçe
          </option>
          <option value="vi" title="Vietnamese">
            Tiếng Việt
          </option>
          <option value="zh-CN" title="Simplified Chinese (China)">
            中文（中国）
          </option>
          <option value="zh-TW" title="Traditional Chinese (Taiwan)">
            中文（台灣）
          </option>
          <option value="uk" title="Ukrainian">
            Українська
          </option>
        </select>
      </label>

      <label
        style={{
          alignItems: "center",
          display: "grid",
          gridGap: "0 0.5rem",
          gridTemplateColumns: "1fr 2fr",
          width: "100%",
          margin: 0,
        }}
      >
        <FormattedMessage
          id="timeZone"
          defaultMessage="Time zone"
          description="Time zone title"
        />
        <TimeZoneInput timeZone={timeZone} onChange={setTimeZone} />
      </label>

      <label
        style={{
          alignItems: "center",
          display: "grid",
          gridGap: "0 0.5rem",
          gridTemplateColumns: "1fr 2fr",
          width: "100%",
          margin: 0,
        }}
      >
        <span>
          <FormattedMessage
            id="settings.theme"
            defaultMessage="Theme"
            description="Theme selection label"
          />
        </span>
        <select
          value={themePreference}
          onChange={(e) => handleThemeChange(e.target.value as 'light' | 'dark' | 'system')}
        >
          <option value="light">
            <FormattedMessage
              id="settings.theme.light"
              defaultMessage="Light"
              description="Light theme option"
            />
          </option>
          <option value="dark">
            <FormattedMessage
              id="settings.theme.dark"
              defaultMessage="Dark"
              description="Dark theme option"
            />
          </option>
          <option value="system">
            <FormattedMessage
              id="settings.theme.system"
              defaultMessage="System"
              description="System theme option"
            />
          </option>
        </select>
      </label>

      <div style={{ marginBottom: "1rem" }}>
        <div style={{ marginBottom: "0.5rem", fontWeight: 500 }}>
          <FormattedMessage
            id="settings.iconPosition"
            defaultMessage="Settings Icon Position"
            description="Settings icon position label"
          />
        </div>
        <div 
          className="PositionInput" 
          style={{ 
            display: "flex", 
            justifyContent: "center", 
            padding: "1rem", 
            borderRadius: "8px",
            background: "rgba(0,0,0,0.05)"
          }}
        >
          <div
            style={{
              position: "relative",
              width: "120px",
              height: "80px",
              border: "2px solid rgba(0,0,0,0.2)",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.5)"
            }}
          >
            {positions.map((position) => {
              const positionStyles: Record<string, React.CSSProperties> = {
                topLeft: { top: "-6px", left: "-6px" },
                topRight: { top: "-6px", right: "-6px" },
                bottomLeft: { bottom: "-6px", left: "-6px" },
                bottomRight: { bottom: "-6px", right: "-6px" }
              };
              const isSelected = settingsIconPosition === position.value;
              return (
                <button
                  key={position.value}
                  onClick={() => setSettingsIconPosition(position.value)}
                  title={position.value.replace(/([A-Z])/g, ' $1').trim()}
                  style={{
                    position: "absolute",
                    ...positionStyles[position.value],
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    border: isSelected ? "none" : "2px solid rgba(0,0,0,0.2)",
                    background: isSelected ? "#3498db" : "rgba(255,255,255,0.9)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 0,
                    transition: "all 0.2s ease",
                    boxShadow: isSelected ? "0 2px 4px rgba(0,0,0,0.2)" : "none"
                  }}
                >
                  <Icon 
                    name={position.icon} 
                    style={{ 
                      fontSize: "12px", 
                      color: isSelected ? "white" : "rgba(0,0,0,0.5)" 
                    }} 
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <Toggle
          checked={highlightingEnabled}
          onChange={(checked) => setHighlighting(checked)}
          label={<FormattedMessage id="settings.highlighting" defaultMessage="Allow Highlighting" />}
        />

        <Toggle
          checked={hideSettingsIcon}
          onChange={(checked) => setHideSettingsIcon(checked)}
          label={<FormattedMessage id="settings.hideIcon" defaultMessage="Hide Settings Icon" />}
        />

        <Toggle
          checked={autoHideSettings}
          onChange={(checked) => setAutoHideSettings(checked)}
          label={<FormattedMessage id="settings.hideMenu" defaultMessage="Auto-hide Settings Menu" />}
        />
      </div>
    </div>
  );
};

export default System;
