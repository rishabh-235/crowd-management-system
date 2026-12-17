import { useState } from 'react'
import Spinner from '../../../components/feedback/Spinner'
import type { Site } from '../types/site.types'

interface SiteSelectorProps {
  sites: Site[]
  selectedSiteId: string
  isLoading: boolean
  hasError: boolean
  onSelect: (siteId: string) => void
}

export default function SiteSelector({ sites, selectedSiteId, isLoading, hasError, onSelect }: SiteSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const selectedSite = sites.find((site) => site.siteId === selectedSiteId)

  return (
    <div className="topbar-popover-wrap">
      <button
        className="site-button"
        type="button"
        disabled={isLoading}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={`Selected site: ${selectedSite?.name ?? 'none'}. Select a site`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></svg>
        {isLoading ? <><Spinner label="Loading sites" size={16} /><span>Loading sites</span></> : <span>{selectedSite?.name ?? (hasError ? 'Sites unavailable' : 'No sites')}</span>}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>
      </button>
      {isOpen && (
        <div className="topbar-menu site-menu" aria-label="Sites">
          {hasError && <span className="site-menu-message">Could not load sites</span>}
          {!hasError && sites.map((site) => (
            <button
              key={site.siteId}
              type="button"
              aria-pressed={site.siteId === selectedSiteId}
              onClick={() => { onSelect(site.siteId); setIsOpen(false) }}
            >
              {site.name}
            </button>
          ))}
          {!hasError && sites.length === 0 && !isLoading && <span className="site-menu-message">No sites found</span>}
        </div>
      )}
    </div>
  )
}
