
import { Menu, Search, Bell, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import ROUTES from "../constants/routes";

export default function Navbar({ onMenuClick }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(`${ ROUTES.SEARCH }?q = ${ encodeURIComponent(search.trim()) } `);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-app/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">

      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-text-secondary hover:bg-surface lg:hidden"
        >
          <Menu size={21} />
        </button>

        <span className="hidden text-sm font-medium text-text-secondary sm:block">
          Discover the developer ecosystem
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <form
          onSubmit={handleSearch}
          className="flex w-36 items-center gap-2 rounded-lg border border-border bg-surface px-3 sm:w-64"
        >
          <Search size={17} className="shrink-0 text-text-secondary" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-text-secondary"
          />

          <kbd className="hidden rounded border border-border px-1 text-xs text-text-secondary sm:block">
            /
          </kbd>
        </form>

        <button className="hidden rounded-lg border border-border p-2 text-text-secondary hover:bg-surface sm:block">
          <Plus size={19} />
        </button>

        <button className="relative rounded-lg p-2 text-text-secondary hover:bg-surface">
          <Bell size={19} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
        </button>

        <img
          src="https://i.pravatar.cc/100?img=12"
          alt="User avatar"
          className="h-8 w-8 rounded-full border border-border"
        />
      </div>
    </header>
  );
}