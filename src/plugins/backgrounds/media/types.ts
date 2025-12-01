import { API } from "../../types";

export type Data = {
    slideshow?: boolean;
    slideshowInterval?: number;
    transition?: string;
};

export type Cache = File[];

export type Props = API<Data, Cache>;

export const defaultCache: Cache = [];
