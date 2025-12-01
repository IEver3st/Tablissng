import { Config } from "../../types";
import { defineMessages } from "react-intl";
import Dock from "./Dock";
import DockSettings from "./DockSettings";

const messages = defineMessages({
  name: {
    id: "plugins.dock.name",
    defaultMessage: "Dock",
    description: "Name of the Dock widget",
  },
  description: {
    id: "plugins.dock.description",
    defaultMessage: "A dock for your favorite apps.",
    description: "Description of the Dock widget",
  },
});

const config: Config = {
  key: "widget/dock",
  name: messages.name,
  description: messages.description,
  dashboardComponent: Dock,
  settingsComponent: DockSettings,
};

export default config;
