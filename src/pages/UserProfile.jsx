
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
    Search,
    MapPin,
    Building2,
    Users,
    Star,
    GitFork,
    ExternalLink,
    CalendarDays,
    BookOpen,
    Menu,
    Globe,
} from "lucide-react";

import Github from "../components/assets/Github";
import getUserProfile from "../api/services/getUserProfile";

export default function UserProfile() {
    const { userId } = useParams();

    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch GitHub profile
    useEffect(() => {
        let ignore = false;

        const fetchProfile = async () => {
            try {
                setLoading(true);
                setError("");
                setUser(null);
                setRepos([]);

                const result = await getUserProfile(userId);

                if (!ignore) {
                    setUser(result.user);
                    setRepos(result.repos);
                }
            } catch (err) {
                if (!ignore) {
                    setError(
                        err.response?.status === 404
                            ? "GitHub user not found."
                            : err.response?.status === 403
                                ? "GitHub API rate limit exceeded. Try again later."
                                : "Failed to load GitHub profile."
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        if (userId) {
            fetchProfile();
        }

        return () => {
            ignore = true;
        };
    }, [userId]);

    // Loading state
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-border border-t-accent" />
                    <p className="text-sm text-muted">
                        Loading GitHub profile...
                    </p>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background px-5 text-foreground">
                <div className="max-w-md text-center">
                    <Github size={48} className="mx-auto mb-5" />

                    <h2 className="mb-2 text-2xl font-bold">
                        Unable to load profile
                    </h2>

                    <p className="mb-6 text-sm text-muted">
                        {error}
                    </p>

                    <button
                        onClick={() => window.location.reload()}
                        className="rounded-lg border border-border px-5 py-2 text-sm font-semibold hover:bg-surface-hover"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (!user) return null;

    const stats = [
        {
            label: "Public Repositories",
            value: user.repos.toLocaleString(),
            icon: BookOpen,
        },
        {
            label: "Followers",
            value: user.followers.toLocaleString(),
            icon: Users,
        },
        {
            label: "Following",
            value: user.following.toLocaleString(),
            icon: Users,
        },
    ];

    const websiteUrl = user.website
        ? /^https?:\/\//i.test(user.website)
            ? user.website
            : `https://${user.website}`
        : null;

    return (
        <div className="min-h-screen bg-background text-foreground">

            {/* Navbar */}
            <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">

                    <div className="flex items-center gap-3">
                        <Github size={34} />

                        <span className="text-lg font-bold">
                            GitHub Explorer
                        </span>
                    </div>

                    <div className="hidden w-full max-w-md md:block">
                        <div className="flex items-center gap-3 rounded-lg border border-border bg-background px-4 py-2.5">
                            <Search size={18} className="text-muted" />

                            <input
                                placeholder="Search GitHub username..."
                                className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
                            />

                            <kbd className="rounded border border-border px-2 py-0.5 text-xs text-muted">
                                /
                            </kbd>
                        </div>
                    </div>

                    <button className="rounded-lg border border-border p-2 md:hidden">
                        <Menu size={20} />
                    </button>

                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="hidden items-center gap-2 text-sm text-muted hover:text-foreground sm:flex"
                    >
                        GitHub <ExternalLink size={15} />
                    </a>

                </div>
            </header>

            <main className="mx-auto max-w-7xl px-5 py-8">

                {/* Page Heading */}
                <div className="mb-8">
                    <p className="mb-2 text-sm text-muted">
                        Explore developers / Profile
                    </p>

                    <h1 className="text-2xl font-bold">
                        Developer Profile
                    </h1>

                    <p className="mt-1 text-sm text-muted">
                        Explore GitHub profiles, repositories and contributions.
                    </p>
                </div>

                {/* Profile */}
                <section className="grid gap-6 lg:grid-cols-[300px_1fr]">

                    {/* Sidebar */}
                    <aside className="h-fit rounded-card border border-border bg-surface p-5">

                        <img
                            src={user.avatar}
                            alt={user.name}
                            className="mb-5 aspect-square w-36 rounded-full border border-border object-cover"
                        />

                        <h2 className="text-2xl font-bold">
                            {user.name}
                        </h2>

                        <p className="mt-1 text-lg text-muted">
                            @{user.login}
                        </p>

                        <p className="my-5 text-sm leading-6 text-foreground">
                            {user.bio || "No bio available."}
                        </p>

                        <a
                            href={user.profileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mb-5 block w-full rounded-lg border border-border bg-surface-hover py-2 text-center text-sm font-semibold hover:border-muted"
                        >
                            View Profile
                        </a>

                        <div className="space-y-4 text-sm text-muted">

                            {user.company && (
                                <p className="flex items-center gap-3">
                                    <Building2 size={17} />
                                    {user.company}
                                </p>
                            )}

                            {user.location && (
                                <p className="flex items-center gap-3">
                                    <MapPin size={17} />
                                    {user.location}
                                </p>
                            )}

                            {websiteUrl && (
                                <p className="flex items-center gap-3">
                                    <Globe size={17} />

                                    <a
                                        href={websiteUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="break-all text-accent hover:underline"
                                    >
                                        {user.website}
                                    </a>
                                </p>
                            )}

                            {user.joined && (
                                <p className="flex items-center gap-3">
                                    <CalendarDays size={17} />
                                    Joined {user.joined}
                                </p>
                            )}

                        </div>

                        <div className="my-5 border-t border-border" />

                        <div className="flex flex-wrap gap-4 text-sm">

                            <span className="flex items-center gap-2">
                                <Users size={17} className="text-muted" />

                                <b>
                                    {user.followers.toLocaleString()}
                                </b>

                                <span className="text-muted">
                                    followers
                                </span>
                            </span>

                            <span className="text-muted">
                                <b className="text-foreground">
                                    {user.following.toLocaleString()}
                                </b>{" "}
                                following
                            </span>

                        </div>

                    </aside>

                    {/* Main Content */}
                    <div className="min-w-0 space-y-6">

                        {/* Statistics */}
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-card border border-border bg-surface p-4"
                                >
                                    <stat.icon
                                        size={20}
                                        className="mb-3 text-muted"
                                    />

                                    <p className="text-2xl font-bold">
                                        {stat.value}
                                    </p>

                                    <p className="mt-1 text-xs text-muted">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}

                        </div>

                        {/* Contribution Activity */}
                        <section className="rounded-card border border-border bg-surface p-5">

                            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                                <h3 className="font-semibold">
                                    Contribution Activity
                                </h3>

                                <span className="text-xs text-muted">
                                    GitHub Activity
                                </span>
                            </div>

                            <div className="py-8 text-center">
                                <BookOpen
                                    size={32}
                                    className="mx-auto mb-3 text-muted"
                                />

                                <p className="text-sm font-medium">
                                    Contribution data unavailable
                                </p>

                                <p className="mt-1 text-xs text-muted">
                                    Connect a contribution data source to display
                                    the activity graph.
                                </p>
                            </div>

                        </section>

                        {/* Popular Repositories */}
                        <section className="rounded-card border border-border bg-surface">

                            <div className="flex items-center justify-between border-b border-border p-5">

                                <div>
                                    <h3 className="font-semibold">
                                        Popular Repositories
                                    </h3>

                                    <p className="mt-1 text-xs text-muted">
                                        Explore developer projects
                                    </p>
                                </div>

                                <a
                                    href={`https://github.com/${user.login}?tab=repositories`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sm text-accent hover:underline"
                                >
                                    View all
                                </a>

                            </div>

                            <div className="divide-y divide-border">

                                {repos.length > 0 ? (
                                    repos.map((repo) => (
                                        <article
                                            key={repo.name}
                                            className="p-5 transition hover:bg-surface-hover/50"
                                        >

                                            <div className="flex items-center justify-between gap-3">

                                                <a
                                                    href={repo.url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="flex items-center gap-2 font-semibold text-accent hover:underline"
                                                >
                                                    <BookOpen size={16} />
                                                    {repo.name}
                                                </a>

                                                <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
                                                    Public
                                                </span>

                                            </div>

                                            <p className="my-3 text-sm text-muted">
                                                {repo.description ||
                                                    "No description available."}
                                            </p>

                                            <div className="flex flex-wrap items-center gap-5 text-xs text-muted">

                                                {repo.language && (
                                                    <span className="flex items-center gap-2">
                                                        <span
                                                            className="h-3 w-3 rounded-full"
                                                            style={{
                                                                backgroundColor: repo.color,
                                                            }}
                                                        />

                                                        {repo.language}
                                                    </span>
                                                )}

                                                <span className="flex items-center gap-1">
                                                    <Star size={14} />
                                                    {repo.stars}
                                                </span>

                                                <span className="flex items-center gap-1">
                                                    <GitFork size={14} />
                                                    {repo.forks}
                                                </span>

                                                <span>
                                                    Updated {repo.updated}
                                                </span>

                                            </div>

                                        </article>
                                    ))
                                ) : (
                                    <p className="p-8 text-center text-sm text-muted">
                                        No public repositories found.
                                    </p>
                                )}

                            </div>

                        </section>

                    </div>

                </section>

                {/* Footer */}
                <footer className="mt-10 border-t border-border py-6 text-center text-xs text-muted">
                    GitHub Explorer · Built with React & Tailwind CSS
                </footer>

            </main>
        </div>
    );
}
