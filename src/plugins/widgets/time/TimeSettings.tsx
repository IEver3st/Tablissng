import React, { FC } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { Props, defaultData } from "./types";
import TimeZoneInput from "../../../views/shared/timeZone/TimeZoneInput";
import { pluginMessages } from "../../../locales/messages";
import Toggle from "../../../views/shared/Toggle";

const TimeSettings: FC<Props> = ({ data = defaultData, setData }) => {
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
      checked={!data.hideTime}
      onChange={(checked) => setData({ ...data, hideTime: !checked })}
      label={
        <FormattedMessage
          id="plugins.time.displayTime"
          defaultMessage="Display time"
          description="Display time title"
        />
      }
    />

    {!data.hideTime && (
    <>
      <label>
        <input
          type="radio"
          checked={data.mode === "analogue"}
          onChange={() => setData({ ...data, mode: "analogue" })}
        />{" "}
        <FormattedMessage
          id="plugins.time.analogue"
          defaultMessage="Analogue"
          description="Analogue title"
        />
      </label>

      {data.mode === "analogue" && (
        <Toggle
          checked={data.colorCircles}
          onChange={(checked) => setData({ ...data, colorCircles: checked })}
          label={
            <FormattedMessage
              id="plugins.time.colorCircles"
              defaultMessage="Color circles"
              description="Color circles title"
            />
          }
        />
      )}

      <label>
        <input
          type="radio"
          checked={data.mode === "digital" && data.hour12}
          onChange={() => setData({ ...data, mode: "digital", hour12: true })}
        />{" "}
        <FormattedMessage
          id="plugins.time.12hrs"
          defaultMessage="12-hour digital"
          description="12-hour digital title"
        />
      </label>

      <label>
        <input
          type="radio"
          checked={data.mode === "digital" && !data.hour12}
          onChange={() => setData({ ...data, mode: "digital", hour12: false })}
        />{" "}
        <FormattedMessage
          id="plugins.time.24hrs"
          defaultMessage="24-hour digital"
          description="24-hour digital title"
        />
      </label>

      <Toggle
        checked={data.showSeconds}
        onChange={(checked) => setData({ ...data, showSeconds: checked })}
        label={
          <FormattedMessage
            id="plugins.time.displaySeconds"
            defaultMessage="Display seconds"
            description="Display seconds title"
          />
        }
      />

      <Toggle
        checked={data.showMinutes}
        onChange={(checked) => setData({ ...data, showMinutes: checked })}
        label={
          <FormattedMessage
            id="plugins.time.displayMinutes"
            defaultMessage="Display minutes"
            description="Display minutes title"
          />
        }
      />

      {data.mode === "digital" && data.hour12 && (
        <Toggle
          checked={data.showDayPeriod}
          onChange={(checked) =>
            setData({ ...data, showDayPeriod: checked })
          }
          label={
            <FormattedMessage
              id="plugins.time.displayDayPeriod"
              defaultMessage="Display day period"
              description="Display day period title"
            />
          }
        />
      )}
    </>
    )}

    <Toggle
      checked={data.showDate}
      onChange={(checked) => setData({ ...data, showDate: checked })}
      label={
        <FormattedMessage
          id="plugins.time.displayDate"
          defaultMessage="Display date"
          description="Display date title"
        />
      }
    />
  </div>
  );
};

export default TimeSettings;
