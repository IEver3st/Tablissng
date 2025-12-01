import React, { FC } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import LocationInput from "./LocationInput";
import { defaultData, Props } from "./types";
import { pluginMessages } from "../../../locales/messages";
import Toggle from "../../../views/shared/Toggle";

const WeatherSettings: FC<Props> = ({ data = defaultData, setData }) => {
  const intl = useIntl();
  return (
    <div className="WeatherSettings">
      <LocationInput
        latitude={data.latitude}
        longitude={data.longitude}
        onChange={(location) => setData({ ...data, ...location })}
      />

      {data.latitude && data.latitude ? (
        <>
          <label>

            <FormattedMessage
              id="plugins.weather.locationName"
              defaultMessage="Location display name"
              description="Location name title"
            />

            <input
              type="text"
              value={data.name || ""}
              placeholder={intl.formatMessage(pluginMessages.namePlaceholder)}
              onChange={(event) =>
                setData({ ...data, name: event.target.value || undefined })
              }
            />
          </label>

          <hr />

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1rem" }}>
            <Toggle
              checked={data.showDetails}
              onChange={(checked) => setData({ ...data, showDetails: checked })}
              label={<FormattedMessage id="plugins.weather.showDetails" defaultMessage="Show extended details" />}
            />

            {data.showDetails && (
              <Toggle
                checked={!!data.extendedDetails}
                onChange={(checked) => setData({ ...data, extendedDetails: checked })}
                label={<FormattedMessage id="plugins.weather.extendedDetails" defaultMessage="Horizontal layout" />}
              />
            )}

            <Toggle
              checked={data.showCity}
              onChange={(checked) => setData({ ...data, showCity: checked })}
              label={<FormattedMessage id="plugins.weather.showCity" defaultMessage="Show city display name" />}
            />
          </div>


          <label>
            <input
              type="radio"
              checked={data.units === "si"}
              onChange={() => setData({ ...data, units: "si" })}
            />{" "}
            <FormattedMessage
              id="plugins.weather.metricUnits"
              defaultMessage="Metric units"
              description="Metric units title"
            />

          </label>

          <label>
            <input
              type="radio"
              checked={data.units === "us"}
              onChange={() => setData({ ...data, units: "us" })}
            />{" "}
            <FormattedMessage
              id="plugins.weather.imperialUnits"
              defaultMessage="Imperial units"
              description="Imperial units title"
            />
          </label>

          <p>
            <a
              href="https://open-meteo.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <FormattedMessage
                id="plugins.weather.dataBy"
                defaultMessage="Weather data by Open-Meteo.com"
                description="Weather data title"
              />
            </a>
          </p>
        </>
      ) : null}
    </div>
  );
};

export default WeatherSettings;
