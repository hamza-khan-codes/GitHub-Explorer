import { useState } from "react";
import { Bookmark, Search } from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import RepositoryCard from "../components/common/RepositoryCard";
import { repositories } from "../data/mockData";

export default function SavedRepositories({ savedIds, onToggleSave }) {
    const [search, setSearch] = useState("");

    const savedRepos = repositories.filter((repo) => {
        const matchesSaved = savedIds.includes(repo.id);

        const matchesSearch =
            `${repo.name} ${repo.owner} ${repo.description}`
                .toLowerCase()
                .includes(search.toLowerCase());

        return matchesSaved && matchesSearch;
    });

    return (
        <div>
            <PageHeader
                title="Saved Repositories"
                description="Your personal library of bookmarked repositories."
            >
                <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2">
                    <Bookmark size={17} className="text-accent" />
                    <span className="text-sm font-medium">
                        {savedIds.length} saved
                    </span>
                </div>
            </PageHeader>

            <div className="mb-6 flex items-center gap-3 rounded-xl border border-border bg-surface px-4">
                <Search size={18} className="text-text-secondary" />

                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search saved repositories..."
                    className="h-12 w-full bg-transparent text-sm outline-none"
                />
            </div>

            {savedRepos.length ? (
                <div className="grid gap-4 xl:grid-cols-2">
                    {savedRepos.map((repo) => (
                        <RepositoryCard
                            key={repo.id}
                            repo={repo}
                            isSaved={true}
                            onToggleSave={onToggleSave}
                        />
                    ))}
                </div>
            ) : (
                <div className="rounded-xl border border-dashed border-border py-16 text-center">
                    <Bookmark
                        size={35}
                        className="mx-auto mb-4 text-text-secondary"
                    />

                    <h2 className="font-semibold">No saved repositories found</h2>

                    <p className="mt-2 text-sm text-text-secondary">
                        Bookmark interesting repositories to find them here.
                    </p>
                </div>
            )}
        </div>
    );
}