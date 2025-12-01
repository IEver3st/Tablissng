import React from "react";
import { FormattedMessage } from "react-intl";
import { defaultData, Props } from "./types";
import Toggle from "../../../views/shared/Toggle";

const IpInfoSettings: React.FC<Props> = ({ data = defaultData, setData }) => (
  <div className="IpInfoSettings">
    <Toggle
      checked={data.displayCity}
      onChange={(checked) => setData({ ...data, displayCity: checked })}
      label={
        <FormattedMessage
          id="plugins.ipInfo.displayCity"
          defaultMessage="Display City"
          description="Display City title"
        />
      }
    />

    <Toggle
      checked={data.displayCountry}
      onChange={(checked) =>
        setData({ ...data, displayCountry: checked })
      }
      label={
        <FormattedMessage
          id="plugins.ipInfo.displayCountry"
          defaultMessage="Display Country"
          description="Display Country title"
        />
      }
    />

    <Toggle
      checked={data.hideIP}
      onChange={(checked) => setData({ ...data, hideIP: checked })}
      label={
        <FormattedMessage
          id="plugins.ipInfo.hideIP"
          defaultMessage="Hide IP"
          description="Option to hide IP address"
        />
      }
    />

    <Toggle
      checked={data.maskIP}
      onChange={(checked) => setData({ ...data, maskIP: checked })}
      label={
        <FormattedMessage
          id="plugins.ipInfo.maskIP"
          defaultMessage="Mask IP"
          description="Option to mask IP address"
        />
      }
    />

    <Toggle
      checked={data.clickToRefresh}
      onChange={(checked) => setData({ ...data, clickToRefresh: checked })}
      label={
        <FormattedMessage
          id="plugins.ipInfo.clickToRefresh"
          defaultMessage="Enable Click to Refresh"
          description="Option to enable click to refresh functionality"
        />
      }
    />
  </div>
);

export default IpInfoSettings;
