import { useMemo, useState } from "react";
import { Search, Hash } from "lucide-react";
import { useSearchParams, Link } from "react-router-dom";

import PageHeader from "../components/common/PageHeader";
import { topics, repositories } from "../data/mockData";
import RepositoryCard from "../components/common/RepositoryCard";

export default function Topics({ savedIds, onToggleSave }) {
    const [params, setParams] = useSearchParams();
    const [search, setSearch] = useState("");

    const selectedTopic = params.get("topic");

    const filteredTopics = useMemo(
        () =>
            topics.filter((topic) =>
                topic.name.toLowerCase().includes(search.toLowerCase())
            ),
        [search]
    );

    const topicRepos = repositories.filter((repo) =>
        repo.topics.some(
            (topic) => topic.toLowerCase() === selectedTopic?.toLowerCase()
        )
    );

    return (
        <div>
            <PageHeader
                title="Topics"
                description="Explore technologies, programming languages and communities."
            />

            <div className="mb-7 flex items-center gap-3 rounded-xl border border-border bg-surface px-4">
                <Search size={18} className="text-text-secondary" />
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Find a topic..."
                    className="h-12 w-full bg-transparent text-sm outline-none"
                />
            </div>

            {selectedTopic && (
                <section className="mb-8 rounded-xl border border-border bg-surface p-5">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-lg font-bold">
                            Repositories tagged: {selectedTopic}
                        </h2>
                        <button
                            onClick={() => setParams({})}
                            className="text-sm text-accent"
                        >
                            Clear filter
                        </button>
                    </div>

                    {topicRepos.length ? (
                        <div className="grid gap-4 xl:grid-cols-2">
                            {topicRepos.map((repo) => (
                                <RepositoryCard
                                    key={repo.id}
                                    repo={repo}
                                    isSaved={savedIds.includes(repo.id)}
                                    onToggleSave={onToggleSave}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-text-secondary">
                            No matching repositories in this demo dataset.
                        </p>
                    )}
                </section>
            )}

            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold">Popular topics</h2>
                <span className="text-sm text-text-secondary">
                    {filteredTopics.length} topics
                </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {filteredTopics.map((topic) => (
                    <button
                        key={topic.name}
                        onClick={() => setParams({ topic: topic.name })}
                        className={`rounded-xl border bg-surface p-5 text-left transition hover:border-accent ${selectedTopic === topic.name
                                ? "border-accent"
                                : "border-border"
                            }`}
                    >
                        <div className="mb-4 flex items-center justify-between">
                            <div
                                className="rounded-lg p-2"
                                style={{ backgroundColor: `${topic.color}20` }}
                            >
                                <Hash size={20} style={{ color: topic.color }} />
                            </div>

                            <span className="text-xs text-text-secondary">
                                {topic.category}
                            </span>
                        </div>

                        <h3 className="font-semibold">{topic.name}</h3>

                        <p className="mt-2 min-h-10 text-xs leading-5 text-text-secondary">
                            {topic.description}
                        </p>

                        <p className="mt-4 text-xs text-accent">
                            {topic.repos} repositories
                        </p>
                    </button>
                ))}
            </div>

            {filteredTopics.length === 0 && (
                <p className="py-10 text-center text-text-secondary">
                    No topics found.
                </p>
            )}
        </div>
    );
}