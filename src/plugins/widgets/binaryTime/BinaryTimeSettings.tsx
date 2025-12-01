import React, { FC } from "react";
import { FormattedMessage, defineMessages, useIntl } from "react-intl";
import { Props, defaultData } from "./types";
import TimeZoneInput from "../../../views/shared/timeZone/TimeZoneInput";
import { pluginMessages } from "../../../locales/messages";
import Toggle from "../../../views/shared/Toggle";

const BinaryTimeSettings: FC<Props> = ({ data = defaultData, setData }) => {
  const intl = useIntl();

  return (
    <div className="TimeSettings">
      <label>
        <FormattedMessage
          {...pluginMessages.yourName}
        />
        <input
          type="text"
          value={data.name}
          placeholder={intl.formatMessage(pluginMessages.namePlaceholder)}
          onChange={(event) => setData({ ...data, name: event.target.value })}
        />
      </label>

      <label>
        <FormattedMessage {...pluginMessages.timeZone} />
        <TimeZoneInput
          timeZone={data.timeZone}
          onChange={(timeZone) => setData({ ...data, timeZone })}
        />
      </label>

      <Toggle
        checked={data.showSeconds}
        onChange={(checked) => setData({ ...data, showSeconds: checked })}
        label={
          <FormattedMessage
            id="plugins.binaryTime.showSeconds"
            defaultMessage="Display seconds"
            description="Label for show seconds checkbox"
          />
        }
      />

      <Toggle
        checked={data.showMinutes}
        onChange={(checked) => setData({ ...data, showMinutes: checked })}
        label={
          <FormattedMessage
            id="plugins.binaryTime.showMinutes"
            defaultMessage="Display minutes"
            description="Label for show minutes checkbox"
          />
        }
      />

      <Toggle
        checked={data.showHours}
        onChange={(checked) => setData({ ...data, showHours: checked })}
        label={
          <FormattedMessage
            id="plugins.binaryTime.showHours"
            defaultMessage="Display hours"
            description="Label for show hours checkbox"
          />
        }
      />

      <label>
        <FormattedMessage
          id="plugins.binaryTime.activeColor"
          defaultMessage="Active Color"
          description="Label for active color picker"
        />
        <input
          type="color"
          value={data.onColor}
          onChange={(event) => setData({ ...data, onColor: event.target.value })}
        />
      </label>

      <label>
        <FormattedMessage
          id="plugins.binaryTime.inactiveColor"
          defaultMessage="Inactive Color"
          description="Label for inactive color picker"
        />
        <input
          type="color"
          value={data.offColor}
          onChange={(event) => setData({ ...data, offColor: event.target.value })}
        />
      </label>
    </div>
  );
};

export default BinaryTimeSettings;
