import { useCallback, useMemo, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { useAppDispatch } from "../app/hooks";
import { baseApi } from "../app/api/baseApi";
import { clearCredentials } from "../features/auth/authSlice";
import { clearAuthSession } from "../features/auth/authSessionStorage";
import AlertsDrawer from "../features/alerts/components/AlertsDrawer";
import SiteSelector from "../features/sites/components/SiteSelector";
import { useGetSitesQuery } from "../features/sites/api/sitesApi";
import { APP_ROUTES } from "../lib/constants";
import { getUtcRange } from "../lib/dateRange";
import type { DashboardDateRange } from "./dashboardContext.types";
import { useRealtimeUpdates } from "../features/realtime/useRealtimeUpdates";
import { applyLiveOccupancyUpdate } from "../features/realtime/realtimeState";
import type { LiveSiteSnapshot, RealtimeAlertEvent, RealtimeEvent } from "../features/realtime/realtime.types";
import "../styles/dashboard.css";

type IconName =
  | "overview"
  | "entries"
  | "calendar"
  | "pin"
  | "bell"
  | "menu"
  | "logout"
  | "chevron"
  | "close";

export function DashboardIcon({
  name,
  size = 22,
}: {
  name: IconName;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.55,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  switch (name) {
    case "overview":
      return (
        <svg {...common}>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9.5V21h14V9.5M9 21v-7h6v7" />
        </svg>
      );
    case "entries":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
          <path d="M8 8h8v8M16 8l-8 8" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
          <path d="M7.5 3v4M16.5 3v4M4 9.5h16" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case "bell":
      return (
        <svg {...common}>
          <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "logout":
      return (
        <svg {...common}>
          <path d="M10 17l5-5-5-5M15 12H3" />
          <path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...common}>
          <path d="m7 10 5 5 5-5" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
  }
}

function BrandMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 45 56"
    >
      <g fill="#fff">
        <path
          d="M94.974,148.96h0a1.809,1.809,0,0,0-1.814,1.811,1.814,1.814,0,0,0,3.629,0,1.808,1.808,0,0,0-1.814-1.811Z"
          transform="translate(-79.192 -126.625)"
        />
        <path d="M30.059,23.9h0A13.223,13.223,0,0,0,17.013,10.876c-2.158-.049-2.158-3.33,0-3.281A16.506,16.506,0,0,1,33.346,23.9c.048,2.155-3.237,2.105-3.287,0Zm-6.131.783h0a8.234,8.234,0,0,0-8.142-8.08c-2.11-.1-2.11-3.378,0-3.33a11.659,11.659,0,0,1,11.428,11.41c.048,2.155-3.237,2.107-3.287,0Zm-3.335.343h0a4.3,4.3,0,0,1-1.324,2.546c-.49.538-3.188,3.183-3.483,3.477a.049.049,0,1,1-.1,0c-1.128-1.126-2.3-2.252-3.434-3.428l-.294-.294a4.912,4.912,0,0,1-1.128-2.645,4.509,4.509,0,0,1,.049-1.42,4.841,4.841,0,0,1,1.667-2.889A5.068,5.068,0,0,1,15.3,19.249a6.268,6.268,0,0,1,1.373.049,5.114,5.114,0,0,1,2.943,1.763,5,5,0,0,1,.981,3.966ZM36.926,6.174h0C30.01-.681,17.6-2,9.312,3.09,3.181,6.909.778,12.834.043,19.934c-.687,13.271,7.945,26.835,19.08,34.571,4.071,2.84,4.464-.049,3.531-.979-1.913-2.008-6.278-7.3-6.867-9.206-1.227-4.065.343-6.708,4.561-6.66a35.923,35.923,0,0,0,7.6-.538c6.719-1.322,11.82-4.9,13.832-11.752,2.207-7.3.54-13.808-4.855-19.2Z" />
      </g>
    </svg>
  );
}

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [sidebarCompact, setSidebarCompact] = useState(() =>
    window.matchMedia("(max-width: 1100px)").matches,
  );
  const [selectedSiteId, setSelectedSiteId] = useState("");
  const [language, setLanguage] = useState<"En" | "ع">("En");
  const [dateMenuOpen, setDateMenuOpen] = useState(false);
  const [dateLabel, setDateLabel] = useState<DashboardDateRange>("Today");
  const [liveSnapshots, setLiveSnapshots] = useState<Record<string, LiveSiteSnapshot>>({});
  const [realtimeAlerts, setRealtimeAlerts] = useState<RealtimeAlertEvent[]>([]);

  const handleRealtimeUpdate = useCallback((event: RealtimeEvent) => {
    if (event.type === "live_occupancy") {
      setLiveSnapshots((current) => ({
        ...current,
        [event.payload.siteId]: applyLiveOccupancyUpdate(
          current[event.payload.siteId],
          event.payload,
        ),
      }));
      return;
    }

    if (event.type === "alert") {
      setRealtimeAlerts((current) => [
        event.payload,
        ...current.filter((alert) => alert.eventId !== event.payload.eventId),
      ].slice(0, 50));
    }
  }, []);

  useRealtimeUpdates(handleRealtimeUpdate);
  const sitesQuery = useGetSitesQuery();
  const sites = useMemo(
    () => sitesQuery.currentData ?? [],
    [sitesQuery.currentData],
  );
  const siteId = sites.some((site) => site.siteId === selectedSiteId)
    ? selectedSiteId
    : (sites[0]?.siteId ?? "");
  const selectedSite = sites.find((site) => site.siteId === siteId);
  const siteTimezone = selectedSite?.timezone ?? "UTC";
  const dateRange = useMemo(
    () => getUtcRange(dateLabel, siteTimezone),
    [dateLabel, siteTimezone],
  );
  const isEntries = location.pathname.startsWith(APP_ROUTES.entries);

  function handleLogout() {
    clearAuthSession();
    dispatch(clearCredentials());
    dispatch(baseApi.util.resetApiState());
    navigate(APP_ROUTES.login, { replace: true });
  }

  return (
    <div className={`dashboard-app${sidebarCompact ? " sidebar-compact" : ""}`}>
      <aside className="dashboard-sidebar">
        <svg
          className="sidebar-network"
          viewBox="0 0 240 1100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M-25 480 80 615l128-30 60 95M-30 680l110-65 70 210 58-145M-20 970l100-355 145-240M-20 820l100-205 135 130M80 615l-70 145 145 65 60-145M10 760l-5 190 80-335 155 250M-5 950l150-125 95-120M-5 1040l150-215 110 190" />
          <path d="M0 550 210 585 240 410M0 880l85-265 155-95" />
        </svg>
        <div className="sidebar-topline">
          <Link
            className="brand"
            to={APP_ROUTES.overview}
            aria-label="Kloudspot dashboard home"
          >
            <BrandMark />
            <span>kloudspot</span>
          </Link>
          <button
            className="sidebar-toggle icon-button"
            onClick={() => setSidebarCompact((value) => !value)}
            aria-label="Toggle navigation width"
          >
            <DashboardIcon name="menu" size={18} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <Link
            to={APP_ROUTES.overview}
            className={`nav-item${!isEntries ? " active" : ""}`}
            title="Overview"
          >
            <DashboardIcon name="overview" />
            <span>Overview</span>
          </Link>
          <Link
            to={APP_ROUTES.entries}
            className={`nav-item${isEntries ? " active" : ""}`}
            title="Crowd Entries"
          >
            <DashboardIcon name="entries" />
            <span>Crowd Entries</span>
          </Link>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          <DashboardIcon name="logout" size={19} />
          <span>Logout</span>
        </button>
      </aside>

      <div className="dashboard-shell">
        <header className="dashboard-topbar">
          <div className="topbar-branding">
            <span className="product-name">Crowd Solutions</span>
            <span className="topbar-divider" />
            <SiteSelector
              sites={sites}
              selectedSiteId={siteId}
              isLoading={sitesQuery.isLoading}
              hasError={Boolean(sitesQuery.error)}
              onSelect={setSelectedSiteId}
            />
          </div>

          <div className="topbar-actions">
            <button
              className="language-switch"
              onClick={() =>
                setLanguage((value) => (value === "En" ? "ع" : "En"))
              }
              aria-label="Change language"
            >
              <span className={language === "En" ? "selected" : ""}>En</span>
              <span className={language === "ع" ? "selected" : ""}>ع</span>
            </button>
            <button
              className="header-icon-button notification-button"
              onClick={() => setAlertsOpen(true)}
              aria-label="Open alerts"
            >
              <DashboardIcon name="bell" size={23} />
              <i />
            </button>
            <button className="user-avatar" aria-label="User profile" />
          </div>
        </header>

        <main className={`dashboard-main${isEntries ? " entries-main" : ""}`}>
          <div className="page-toolbar">
            <h1>{isEntries ? "Crowd Entries" : "Overview"}</h1>
            <div className="topbar-popover-wrap date-popover-wrap">
              <button
                className="date-button"
                onClick={() => setDateMenuOpen((value) => !value)}
                aria-expanded={dateMenuOpen}
              >
                <DashboardIcon name="calendar" size={19} />
                <span>{dateLabel}</span>
              </button>
              {dateMenuOpen && (
                <div className="topbar-menu date-menu">
                  {(
                    [
                      "Today",
                      "Yesterday",
                      "Last 7 days",
                      "Last 30 days",
                    ] as const
                  ).map((label) => (
                    <button
                      key={label}
                      onClick={() => {
                        setDateLabel(label);
                        setDateMenuOpen(false);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <Outlet
            context={{
              siteId,
              ...dateRange,
              dateRangeLabel: dateLabel,
              isSitesLoading: sitesQuery.isFetching,
              siteTimezone,
              liveSnapshot: liveSnapshots[siteId],
            }}
          />
        </main>
      </div>

      {alertsOpen && (
        <AlertsDrawer
          alerts={realtimeAlerts.filter((alert) => !siteId || alert.siteId === siteId)}
          onClose={() => setAlertsOpen(false)}
        />
      )}
    </div>
  );
}
