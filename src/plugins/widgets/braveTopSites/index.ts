import { Config } from "../../types";
import { defineMessages } from "react-intl";
import BraveTopSites from "./BraveTopSites";
import BraveTopSitesSettings from "./BraveTopSitesSettings";
import { defaultData, defaultCache } from "./types";

const messages = defineMessages({
    name: {
        id: "plugins.braveTopSites.name",
        defaultMessage: "Brave Top Sites",
        description: "Name of the Brave Top Sites widget",
    },
    description: {
        id: "plugins.braveTopSites.description",
        defaultMessage: "Frequently visited sites in Brave browser style",
        description: "Description of the Brave Top Sites widget",
    },
});

const config: Config = {
    key: "widget/brave-top-sites",
    name: messages.name,
    description: messages.description,
    dashboardComponent: BraveTopSites,
    settingsComponent: BraveTopSitesSettings,
    defaultData,
    defaultCache,
};

export default config;
