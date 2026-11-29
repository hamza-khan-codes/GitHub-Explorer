import {
    Star,
    GitFork,
    Users,
    BookOpen,
    ArrowRight,
    TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

import PageHeader from "../components/common/PageHeader";
import RepositoryCard from "../components/common/RepositoryCard";
import DeveloperCard from "../components/common/DeveloperCard";
import { repositories, developers } from "../data/mockData";
import apiInstance from "../api/apiInstance";
import { getPopularRepos } from "../api/services/getPopularRepos";
import { useEffect, useState } from "react";
import RepositorySkeleton from "../components/common/RepositorySkeleton";

export default function Home({ savedIds, onToggleSave }) {
    const [repositories, setRepositories] = useState([])
    const [loading, setLoading] = useState({
        popularRepoLod: true,
    })
    const stats = [
        { label: "Repositories", value: "12.8K", icon: BookOpen },
        { label: "Developers", value: "8.4K", icon: Users },
        { label: "Total Stars", value: "2.4M", icon: Star },
        { label: "Total Forks", value: "184K", icon: GitFork },
    ];

    const fetchPopularRepo = async () => {
        setLoading((state) => ({ ...state, popularRepoLod: true }))
        const res = await getPopularRepos()
        console.log("Repo :", res)
        const formattedRepos = res?.formattedRepos
        setRepositories(formattedRepos);
        setLoading((state) => ({ ...state, popularRepoLod: false }))

    }

    useEffect(() => {
        const control = new AbortController()
        fetchPopularRepo()
        return () => {
            control.abort()
        }
    }, [])



    return (
        <div>
            <PageHeader
                title="Dashboard"
                description="Discover what's happening in the developer community."
            />

            {/* Welcome */}
            <section className="mb-7 rounded-2xl border border-border bg-gradient-to-r from-[#182b40] to-[#161b22] p-6 sm:p-8">
                <div className="max-w-2xl">
                    <span className="text-sm font-medium text-accent">
                        YOUR DEVELOPER SPACE
                    </span>

                    <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                        Discover. Explore. Build.
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-text-secondary">
                        Find interesting open-source projects, connect with
                        talented developers and discover your next inspiration.
                    </p>

                    <Link
                        to="/explore"
                        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
                    >
                        Start Exploring <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

            {/* Stats */}
            <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.label}
                            className="rounded-xl border border-border bg-surface p-5"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-text-secondary">
                                    {stat.label}
                                </p>
                                <Icon size={19} className="text-accent" />
                            </div>

                            <h3 className="mt-3 text-2xl font-bold">
                                {stat.value}
                            </h3>

                            <p className="mt-1 text-xs text-text-secondary">
                                Community overview
                            </p>
                        </div>
                    );
                })}
            </section>

            {/* Trending repositories */}
            <section className="mb-9">
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold">Popular repositories</h2>
                        <p className="mt-1 text-sm text-text-secondary">
                            Projects developers are exploring.
                        </p>
                    </div>

                    <Link to="/trending" className="text-sm text-accent hover:underline">
                        View all <ArrowRight className="inline" size={15} />
                    </Link>
                </div>

                <div className="grid gap-4 xl:grid-cols-2">
                    {loading.popularRepoLod ? (
                        <>
                        <RepositorySkeleton count={2} />
                        <RepositorySkeleton count={2} />
                        </>
                    ) : (
                            repositories.slice(0, 4).map((repo) => (
                                <RepositoryCard
                                    key={repo.id}
                                    repo={repo}
                                    isSaved={savedIds.includes(repo.id)}
                                    onToggleSave={onToggleSave}
                                />
                            ))
                    )}
                </div>
            </section>

            {/* Developers */}
            <section>
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold">Featured developers</h2>
                        <p className="mt-1 text-sm text-text-secondary">
                            Discover talented open-source developers.
                        </p>
                    </div>

                    <Link to="/explore/developers" className="text-sm text-accent hover:underline">
                        View all <ArrowRight className="inline" size={15} />
                    </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {developers.map((developer) => (
                        <DeveloperCard key={developer.id} developer={developer} />
                    ))}
                </div>
            </section>
        </div>
    );
}