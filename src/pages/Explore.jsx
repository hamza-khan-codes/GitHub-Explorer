import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import PageHeader from "../components/common/PageHeader";
import RepositoryCard from "../components/common/RepositoryCard";
import DeveloperCard from "../components/common/DeveloperCard";
import { repositories, developers, topics } from "../data/mockData";

export default function Explore({ savedIds, onToggleSave }) {
    const [search, setSearch] = useState("");

    const filteredRepos = repositories.filter((repo) =>
        `${repo.name} ${repo.owner} ${repo.description} ${repo.language}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div>
            <PageHeader
                title="Explore"
                description="Find repositories, developers and exciting technologies."
            />

            <div className="mb-8 flex items-center gap-3 rounded-xl border border-border bg-surface px-4">
                <Search size={19} className="text-text-secondary" />
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search repositories by name, language or owner..."
                    className="h-12 w-full bg-transparent text-sm outline-none"
                />
            </div>

            <section className="mb-9">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-bold">Explore repositories</h2>
                    <Link to="/explore/repositories" className="text-sm text-accent">
                        See all <ArrowRight size={14} className="inline" />
                    </Link>
                </div>

                {filteredRepos.length ? (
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
                ) : (
                    <p className="rounded-xl border border-border p-8 text-center text-sm text-text-secondary">
                        No repositories found.
                    </p>
                )}
            </section>

            <section className="mb-9">
                <h2 className="mb-4 text-lg font-bold">Popular topics</h2>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {topics.slice(0, 4).map((topic) => (
                        <Link
                            key={topic.name}
                            to={`/topics?topic=${encodeURIComponent(topic.name)}`}
                            className="rounded-xl border border-border bg-surface p-4 hover:border-accent"
                        >
                            <span
                                className="mb-3 block h-3 w-3 rounded-full"
                                style={{ backgroundColor: topic.color }}
                            />
                            <h3 className="font-semibold">{topic.name}</h3>
                            <p className="mt-1 text-xs text-text-secondary">
                                {topic.repos} repositories
                            </p>
                        </Link>
                    ))}
                </div>
            </section>

            <section>
                <h2 className="mb-4 text-lg font-bold">Developers to discover</h2>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {developers.map((developer) => (
                        <DeveloperCard key={developer.id} developer={developer} />
                    ))}
                </div>
            </section>
        </div>
    );
}