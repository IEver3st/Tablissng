import { API } from "../../types";

export type Site = {
    url: string;
    title: string;
};

export type Data = {
    columns?: number;
    rows?: number;
    showLabels?: boolean;
    tileSize?: "small" | "medium" | "large";
    backgroundColor?: string;
    hoverEffect?: boolean;
};

export type Cache = {
    sites: Site[];
};

export type Props = API<Data, Cache>;

export const defaultData: Data = {
    columns: 6,
    rows: 1,
    showLabels: true,
    tileSize: "medium",
    backgroundColor: "auto",
    hoverEffect: true,
};

export const defaultCache: Cache = {
    sites: [],
};
