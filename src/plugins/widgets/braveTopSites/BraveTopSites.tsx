import React, { FC, useEffect, useState } from 'react';
import { Props, Cache, defaultCache, defaultData } from './types';
import './BraveTopSites.sass';

const getDomain = (url: string): string => {
    try {
        return new URL(url).hostname;
    } catch {
        return url;
    }
};

const getDisplayName = (title: string, url: string): string => {
    if (!title) return getDomain(url).replace('www.', '');
    // Clean up common title patterns
    let cleaned = title.split(/[•|–|-]|:/)[0].split(' - ')[0].trim();
    if (!cleaned || cleaned.length === 0) {
        return getDomain(url).replace('www.', '');
    }
    // Truncate long names
    return cleaned.length > 12 ? cleaned.slice(0, 12) + '…' : cleaned;
};

const isExtension = typeof browser !== 'undefined' && browser.topSites;

export const BraveTopSites: FC<Props> = ({ data = defaultData, cache = defaultCache, setCache }) => {
    const [hasPermission, setHasPermission] = useState<boolean>(!isExtension);

    const updateTopSites = async (granted: boolean) => {
        setHasPermission(granted);
        if (granted && isExtension) {
            const sites = await browser.topSites.get();
            const maxSites = (data.columns || 6) * (data.rows || 1);
            setCache?.({
                sites: sites.slice(0, maxSites).map(site => ({
                    url: site.url,
                    title: site.title || getDomain(site.url)
                }))
            });
        }
    };

    useEffect(() => {
        if (isExtension) {
            browser.permissions.contains({ permissions: ["topSites"] })
                .then(updateTopSites);
        }
    }, [setCache, data.columns, data.rows]);

    const requestPermission = () => {
        if (isExtension) {
            browser.permissions.request({ permissions: ["topSites"] })
                .then(updateTopSites);
        }
    };

    // For extension without permission
    if (isExtension && !hasPermission) {
        return (
            <div className="BraveTopSites">
                <button className="permission-btn" onClick={requestPermission}>
                    Enable Top Sites
                </button>
            </div>
        );
    }

    // Show message if no sites configured (web version or empty cache)
    if (!cache.sites || cache.sites.length === 0) {
        return (
            <div className="BraveTopSites">
                <div className="empty-state">
                    {isExtension ? 'Loading top sites...' : 'Add sites in settings'}
                </div>
            </div>
        );
    }

    const tileSize = data.tileSize || "medium";
    const columns = data.columns || 6;
    const showLabels = data.showLabels !== false;
    const hoverEffect = data.hoverEffect !== false;

    return (
        <div 
            className={`BraveTopSites size-${tileSize} ${hoverEffect ? 'hover-enabled' : ''}`}
            style={{
                gridTemplateColumns: `repeat(${columns}, 1fr)`,
            }}
        >
            {cache.sites.map((site, index) => {
                const domain = getDomain(site.url);
                const displayName = getDisplayName(site.title, site.url);
                
                return (
                    <a
                        key={`${site.url}-${index}`}
                        href={site.url}
                        className="brave-tile"
                        title={site.title || domain}
                    >
                        <div className="tile-icon">
                            <img
                                src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
                                alt={displayName}
                                onError={(e) => {
                                    // Fallback to first letter
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                    const parent = target.parentElement;
                                    if (parent && !parent.querySelector('.tile-fallback')) {
                                        const fallback = document.createElement('span');
                                        fallback.className = 'tile-fallback';
                                        fallback.textContent = displayName.charAt(0).toUpperCase();
                                        parent.appendChild(fallback);
                                    }
                                }}
                            />
                        </div>
                        {showLabels && (
                            <span className="tile-label">{displayName}</span>
                        )}
                    </a>
                );
            })}
        </div>
    );
};

export default BraveTopSites;
