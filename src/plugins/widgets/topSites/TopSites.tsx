import React, { FC, useEffect, useState, useCallback } from 'react';
import { Props, Cache, defaultCache, defaultData } from './types';
import Display from '../dock/Display';
import './TopSites.sass';

export const truncateText = (text: string, maxLength: number): string => {
    if (maxLength === 0 || text.length <= maxLength) return text;
    return `${text.slice(0, maxLength)}...`;
};

export const cleanTitle = (title: string, url: string): string => {
    if (!title) return new URL(url).hostname;
    let cleaned = title.split(/[•|–|-]|:/)[0].split(' - ')[0].trim();
    if (!cleaned || cleaned.length === 0) return new URL(url).hostname;
    return cleaned;
};

export const TopSites: FC<Props> = ({ data = defaultData, cache = defaultCache, setCache }) => {
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const count = data.count || 10;

    const fetchTopSites = useCallback(async () => {
        try {
            // Check if browser.topSites is available
            if (typeof browser === 'undefined' || !browser.topSites) {
                console.warn('TopSites: browser.topSites API not available');
                setHasPermission(false);
                return;
            }
            
            const sites = await browser.topSites.get();
            console.log('TopSites: Fetched sites:', sites);
            
            setCache?.({
                sites: sites.slice(0, count).map(site => ({
                    url: site.url,
                    title: site.title || new URL(site.url).hostname
                }))
            });
        } catch (err) {
            console.error('TopSites: Error fetching sites:', err);
        }
    }, [setCache, count]);

    const updateTopSites = useCallback(async (granted: boolean) => {
        setHasPermission(granted);
        if (granted) {
            await fetchTopSites();
        }
    }, [fetchTopSites]);

    useEffect(() => {
        // Check if browser API is available
        if (typeof browser === 'undefined' || !browser.permissions) {
            console.warn('TopSites: browser.permissions API not available');
            setHasPermission(false);
            return;
        }

        browser.permissions.contains({ permissions: ["topSites"] })
            .then(updateTopSites)
            .catch(err => {
                console.error('TopSites: Error checking permissions:', err);
                setHasPermission(false);
            });
    }, [updateTopSites]);

    // Re-fetch when count changes
    useEffect(() => {
        if (hasPermission) {
            fetchTopSites();
        }
    }, [count, hasPermission, fetchTopSites]);

    const requestPermission = () => {
        browser.permissions.request({ permissions: ["topSites"] })
            .then(updateTopSites)
            .catch(err => {
                console.error('TopSites: Error requesting permission:', err);
            });
    };

    // Loading state
    if (hasPermission === null) {
        return (
            <div className="TopSites">
                <span style={{ color: 'white', opacity: 0.7 }}>Loading...</span>
            </div>
        );
    }

    if (!hasPermission) {
        return (
            <div className="TopSites">
                <button
                    className="request-permission"
                    style={{ padding: "0.5em 1em" }}
                    onClick={requestPermission}
                >
                    Top Sites permission required
                </button>
            </div>
        );
    }

    // Show message when no sites are available yet
    if (!cache.sites || cache.sites.length === 0) {
        return (
            <div className="TopSites">
                <span style={{ color: 'white', opacity: 0.7 }}>
                    No frequently visited sites yet. Browse some websites and they'll appear here!
                </span>
            </div>
        );
    }

    return (
        <div
            className="TopSites-grid"
            style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${data.columns || 5}, 1fr)`,
                gap: '20px',
                justifyItems: 'center',
            }}
        >
            {cache.sites.map((site, index) => (
                <Display
                    key={index}
                    id={site.url + '-' + index}
                    url={site.url}
                    name={truncateText(cleanTitle(site.title || '', site.url), data.maxTextLength)}
                    icon={data.iconProvider}
                    number={index + 1}
                    linkOpenStyle={data.linkOpenStyle}
                    linksNumbered={data.linksNumbered}
                    customWidth={48}
                    customHeight={48}
                    showLabel={true}
                    className="TopSite-tile"
                />
            ))}
        </div>
    );
};

export default TopSites;