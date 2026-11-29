import { Link } from "react-router-dom";
import {
    Star,
    GitFork,
    CircleDot,
    Bookmark,
    ExternalLink,
} from "lucide-react";

export default function RepositoryCard({
    repo,
    isSaved,
    onToggleSave,
}) {
    return (
        <article className="rounded-xl border border-border bg-surface p-5 transition hover:border-text-secondary/50">
            <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <img
                        src={repo.avatar}
                        alt={repo.owner}
                        className="h-9 w-9 rounded-lg border border-border"
                    />

                    <div className="min-w-0">
                        <Link
                            to={`/repos/${repo.owner}/${repo.name}`}
                            className="block truncate font-semibold text-accent hover:underline"
                        >
                            {repo.owner}/{repo.name}
                        </Link>
                        <p className="text-xs text-text-secondary">
                            Updated {repo.updated}
                        </p>
                    </div>
                </div>

                <button
                    onClick={() => onToggleSave(repo.id)}
                    aria-label={isSaved ? "Remove bookmark" : "Bookmark repository"}
                    className={`rounded-lg p-2 transition ${isSaved
                            ? "bg-accent/10 text-accent"
                            : "text-text-secondary hover:bg-surface-hover"
                        }`}
                >
                    <Bookmark size={17} fill={isSaved ? "currentColor" : "none"} />
                </button>
            </div>

            <p className="mb-4 min-h-10 text-sm leading-6 text-text-secondary">
                {repo.description}
            </p>

            <div className="mb-4 flex flex-wrap gap-2">
                {repo.topics.map((topic) => (
                    <Link
                        key={topic}
                        to={`/topics?topic=${encodeURIComponent(topic)}`}
                        className="rounded-full bg-accent/10 px-2.5 py-1 text-xs text-accent hover:bg-accent/20"
                    >
                        {topic}
                    </Link>
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4 text-xs text-text-secondary">
                <span className="flex items-center gap-1.5">
                    <span
                        className={`h-2.5 w-2.5 rounded-full ${repo.language === "JavaScript"
                                ? "bg-yellow-400"
                                : repo.language === "TypeScript"
                                    ? "bg-blue-400"
                                    : repo.language === "Python"
                                        ? "bg-blue-500"
                                        : "bg-purple-400"
                            }`}
                    />
                    {repo.language}
                </span>

                <span className="flex items-center gap-1">
                    <Star size={14} />
                    {repo.stars.toLocaleString()}
                </span>

                <span className="flex items-center gap-1">
                    <GitFork size={14} />
                    {repo.forks.toLocaleString()}
                </span>

                <span className="flex items-center gap-1">
                    <CircleDot size={14} />
                    {repo.issues}
                </span>

                <Link
                    to={`/repos/${repo.owner}/${repo.name}`}
                    className="ml-auto flex items-center gap-1 text-accent hover:underline"
                >
                    View <ExternalLink size={13} />
                </Link>
            </div>
        </article>
    );
}