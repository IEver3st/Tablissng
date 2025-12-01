import React, { FC } from "react";
import { FormattedMessage } from "react-intl";
import { Props, defaultData } from "./types";
import Toggle from "../../../views/shared/Toggle";

const LiteratureClockSettings: FC<Props> = ({
  data = defaultData,
  setData,
}) => (
  <div className="LiteratureClockSettings">
    <Toggle
      checked={data.showBookAndAuthor}
      onChange={(checked) =>
        setData({ ...data, showBookAndAuthor: checked })
      }
      label={
        <FormattedMessage
          id="plugins.literatureClock.displayBookAndAuthor"
          defaultMessage="Display book and author"
          description="Display book and author title"
        />
      }
    />

    <Toggle
      checked={data.centerText}
      onChange={(checked) => setData({ ...data, centerText: checked })}
      label={
        <FormattedMessage
          id="plugins.literatureClock.alignTextAtCenter"
          defaultMessage="Align text at center"
          description="Align text at center title"
        />
      }
    />

    <Toggle
      checked={data.sfw}
      onChange={(checked) => setData({ ...data, sfw: checked })}
      label={
        <FormattedMessage
          id="plugins.literatureClock.safeForWork"
          defaultMessage="Safe for work only"
          description="Show only safe for work quotes"
        />
      }
    />
  </div>
);

export default LiteratureClockSettings;
