import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import RepositoryCard from "../components/common/RepositoryCard";
import { repositories } from "../data/mockData";

export default function Repositories({ savedIds, onToggleSave }) {
    const [search, setSearch] = useState("");
    const [language, setLanguage] = useState("All");
    const [sort, setSort] = useState("stars");

    const filteredRepos = useMemo(() => {
        return repositories
            .filter((repo) => {
                const matchesSearch =
                    `${repo.name} ${repo.owner} ${repo.description}`
                        .toLowerCase()
                        .includes(search.toLowerCase());

                const matchesLanguage =
                    language === "All" || repo.language === language;

                return matchesSearch && matchesLanguage;
            })
            .sort((a, b) =>
                sort === "stars" ? b.stars - a.stars : a.name.localeCompare(b.name)
            );
    }, [search, language, sort]);

    return (
        <div>
            <PageHeader
                title="Repositories"
                description="Discover open-source projects from across GitHub."
            />

            <div className="mb-6 flex flex-col gap-3 lg:flex-row">
                <div className="flex flex-1 items-center gap-3 rounded-lg border border-border bg-surface px-3">
                    <Search size={18} className="text-text-secondary" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Find a repository..."
                        className="h-11 w-full bg-transparent text-sm outline-none"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <SlidersHorizontal size={17} className="text-text-secondary" />

                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="h-11 rounded-lg border border-border bg-surface px-3 text-sm outline-none"
                    >
                        {["All", "JavaScript", "TypeScript", "Python", "CSS"].map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </select>

                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        className="h-11 rounded-lg border border-border bg-surface px-3 text-sm outline-none"
                    >
                        <option value="stars">Most stars</option>
                        <option value="name">Name</option>
                    </select>
                </div>
            </div>

            <p className="mb-4 text-sm text-text-secondary">
                Showing {filteredRepos.length} repositories
            </p>

            <div className="grid gap-4 xl:grid-cols-2">
                {filteredRepos.map((repo) => (
                    <RepositoryCard
                        key={repo.id}
                        repo={repo}
                        isSaved={savedIds.includes(repo.id)}
                        onToggleSave={onToggleSave}
                    />
                ))}
            </div>

            {filteredRepos.length === 0 && (
                <p className="py-16 text-center text-text-secondary">
                    No repositories match your search.
                </p>
            )}
        </div>
    );
}