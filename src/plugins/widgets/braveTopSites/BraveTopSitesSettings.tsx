import React, { useState } from 'react';
import { Props, defaultData } from './types';
import Toggle from '../../../views/shared/Toggle';

const isExtension = typeof browser !== 'undefined' && browser.topSites;

const BraveTopSitesSettings: React.FC<Props> = ({ data = defaultData, setData, cache, setCache }) => {
    const [newUrl, setNewUrl] = useState('');
    const [newTitle, setNewTitle] = useState('');

    const addSite = () => {
        if (!newUrl) return;
        let url = newUrl;
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }
        const sites = cache?.sites || [];
        setCache?.({
            sites: [...sites, { url, title: newTitle || '' }]
        });
        setNewUrl('');
        setNewTitle('');
    };

    const removeSite = (index: number) => {
        const sites = cache?.sites || [];
        setCache?.({
            sites: sites.filter((_, i) => i !== index)
        });
    };

    return (
        <div className="BraveTopSitesSettings">
            <label>
                Columns
                <input
                    type="number"
                    min="1"
                    max="12"
                    value={data.columns || 6}
                    onChange={(e) => setData({ ...data, columns: parseInt(e.target.value) || 6 })}
                />
            </label>

            <label>
                Rows
                <input
                    type="number"
                    min="1"
                    max="4"
                    value={data.rows || 1}
                    onChange={(e) => setData({ ...data, rows: parseInt(e.target.value) || 1 })}
                />
            </label>

            <label>
                Tile Size
                <select
                    value={data.tileSize || "medium"}
                    onChange={(e) => setData({ ...data, tileSize: e.target.value as "small" | "medium" | "large" })}
                >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                </select>
            </label>

            <Toggle
                checked={data.showLabels !== false}
                onChange={(checked) => setData({ ...data, showLabels: checked })}
                label="Show Labels"
            />

            <Toggle
                checked={data.hoverEffect !== false}
                onChange={(checked) => setData({ ...data, hoverEffect: checked })}
                label="Hover Effect"
            />

            {!isExtension && (
                <>
                    <hr style={{ margin: '1rem 0', border: 'none', borderTop: '1px solid rgba(0,0,0,0.1)' }} />
                    <h4 style={{ margin: '0.5rem 0' }}>Manual Sites</h4>
                    <p className="info" style={{ marginTop: 0 }}>
                        Add your favorite sites manually (web version)
                    </p>
                    
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <input
                            type="text"
                            placeholder="URL (e.g. google.com)"
                            value={newUrl}
                            onChange={(e) => setNewUrl(e.target.value)}
                            style={{ flex: 2 }}
                        />
                        <input
                            type="text"
                            placeholder="Title (optional)"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            style={{ flex: 1 }}
                        />
                    </div>
                    <button 
                        className="button button--primary"
                        onClick={addSite}
                        style={{ marginBottom: '1rem' }}
                    >
                        Add Site
                    </button>

                    {cache?.sites && cache.sites.length > 0 && (
                        <div style={{ marginTop: '0.5rem' }}>
                            {cache.sites.map((site, index) => (
                                <div 
                                    key={index} 
                                    style={{ 
                                        display: 'flex', 
                                        justifyContent: 'space-between', 
                                        alignItems: 'center',
                                        padding: '0.5rem',
                                        background: 'rgba(0,0,0,0.05)',
                                        borderRadius: '4px',
                                        marginBottom: '0.25rem'
                                    }}
                                >
                                    <span style={{ fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {site.title || site.url}
                                    </span>
                                    <button 
                                        onClick={() => removeSite(index)}
                                        style={{ 
                                            background: 'none', 
                                            border: 'none', 
                                            cursor: 'pointer',
                                            color: '#e74c3c',
                                            fontSize: '1.2rem',
                                            padding: '0 0.5rem'
                                        }}
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default BraveTopSitesSettings;
