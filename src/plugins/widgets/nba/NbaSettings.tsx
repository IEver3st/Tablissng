import React, { FC } from "react";
import { FormattedMessage } from "react-intl";
import { Props, defaultData } from "./types";
import Toggle from "../../../views/shared/Toggle";

const NbaSettings: FC<Props> = ({ data = defaultData, setData }) => (
  <div className="NbaSettings">
    <Toggle
      checked={data.displayLogo}
      onChange={(checked) => setData({ ...data, displayLogo: checked })}
      label={
        <FormattedMessage
          id="plugins.nba.displayTeamLogo"
          defaultMessage="Display team logo"
          description="Display team logo title"
        />
      }
    />
  </div>
);

export default NbaSettings;
