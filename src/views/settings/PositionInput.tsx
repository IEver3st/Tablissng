import React from "react";
import { FormattedMessage } from "react-intl";
import { WidgetPosition } from "../../db/state";
import { Icon } from "../shared";
import "./PositionInput.css";

const positions = [
  { value: "topLeft", icon: "arrow-up-left" },
  { value: "topCentre", icon: "arrow-up" },
  { value: "topRight", icon: "arrow-up-right" },
  { value: "middleLeft", icon: "arrow-left" },
  { value: "middleCentre", icon: "crosshair" },
  { value: "middleRight", icon: "arrow-right" },
  { value: "bottomLeft", icon: "arrow-down-left" },
  { value: "bottomCentre", icon: "arrow-down" },
  { value: "bottomRight", icon: "arrow-down-right" },
] as const;

type Props = {
  value: WidgetPosition;
  onChange: (value: WidgetPosition) => void;
};

const PositionInput: React.FC<Props> = ({ value, onChange }) => (
  <div className="PositionInput">
    <label>
      <FormattedMessage
        id="settings.position"
        defaultMessage="Position"
        description="Position title"
      />
    </label>

    <div className="position-container">
      <div className="position-rectangle">
        {positions.map((position) => (
          <button
            key={position.value}
            className={`position-button position-${position.value} ${value === position.value ? "active" : ""}`}
            onClick={() => onChange(position.value)}
            title={position.value.replace(/([A-Z])/g, ' $1').trim()}
          >
            <Icon name={position.icon} />
          </button>
        ))}
      </div>
    </div>

    <div className="free-position-container">
      <button
        className={`free-position-button ${value === "free" ? "active" : ""}`}
        onClick={() => onChange("free")}
      >
        <Icon name="move" />
        <span>Free Position</span>
        <span className="beta-badge">BETA</span>
      </button>
    </div>
  </div>
);

export default PositionInput;
