import { NavLink } from "react-router-dom";
import {
  House,
  Compass,
  Users,
  BookAIcon,
  TrendingUp,
  Tags,
  Layers,
  Bookmark,
  Settings,
  X,
  Search,

} from "lucide-react";



import Github from "../components/assets/Github";

import ROUTES from "../constants/routes";

const navigation = [
  {
    title: "DISCOVER",
    items: [
      { label: "Home", path: ROUTES.HOME, icon: House },
      { label: "Explore", path: ROUTES.EXPLORE, icon: Compass },
      { label: "Developers", path: ROUTES.DEVELOPERS, icon: Users },
      { label: "Repositories", path: ROUTES.REPOSITORIES, icon: BookAIcon },
      { label: "Trending", path: ROUTES.TRENDING, icon: TrendingUp },
      { label: "Topics", path: ROUTES.TOPICS, icon: Tags },
      { label: "Collections", path: ROUTES.COLLECTIONS, icon: Layers },
    ],
  },
  {
    title: "YOUR LIBRARY",
    items: [
      { label: "Saved repositories", path: ROUTES.SAVED, icon: Bookmark },
    ],
  },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex w-64 flex-col
border-r border-border bg-sidebar
transition-transform duration-300
lg:translate-x-0
          ${ open ? "translate-x-0" : "-translate-x-full" }
`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <NavLink to={ROUTES.HOME} className="flex items-center gap-3">
            <div className="rounded-lg bg-surface p-2">
              <Github size={22} />
            </div>

            <span className="text-lg font-bold tracking-tight">
              DevExplore
            </span>
          </NavLink>

          <button
            onClick={onClose}
            className="rounded-md p-2 text-text-secondary hover:bg-surface lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* Search shortcut */}
        <div className="px-4 pt-5">
          <NavLink
            to={ROUTES.SEARCH}
            className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-secondary hover:border-accent"
          >
            <Search size={17} />
            <span>Search anything...</span>
            <span className="ml-auto rounded border border-border px-1.5 text-xs">
              /
            </span>
          </NavLink>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[11px] font-semibold tracking-widest text-text-secondary">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === ROUTES.HOME}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
    isActive
        ? "bg-surface-hover text-text-primary"
        : "text-text-secondary hover:bg-surface hover:text-text-primary"
} `
                      }
                    >
                      <Icon size={18} />
                      {item.label}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom profile */}
        <div className="border-t border-border p-4">
          <NavLink
            to={ROUTES.SETTINGS}
            className="flex items-center gap-3 rounded-lg p-2 hover:bg-surface"
          >
            <img
              src="https://i.pravatar.cc/100?img=12"
              alt="Profile"
              className="h-9 w-9 rounded-full"
            />

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                Alex Morgan
              </p>
              <p className="truncate text-xs text-text-secondary">
                @alexmorgan
              </p>
            </div>

            <Settings size={17} className="text-text-secondary" />
          </NavLink>
        </div>
      </aside>
    </>
  );
}