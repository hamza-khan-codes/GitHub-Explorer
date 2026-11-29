import { useEffect, useState } from "react";
import { TrendingUp, Star, GitFork } from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import RepositoryCard from "../components/common/RepositoryCard";
import { getPopularRepos } from "../api/services/getPopularRepos";
import RepositorySkeleton from "../components/common/RepositorySkeleton";

export default function Trending({ savedIds, onToggleSave }) {
    const [period, setPeriod] = useState("daily");
    const [language, setLanguage] = useState("All");
    const [repositories, setRepositories] = useState([])
    const [loading, setLoading] = useState({
        popularRepoLod: true,
    })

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

    const filtered = repositories.filter((repo) =>
        language === "All" || repo.language === language
    );

    const sorted = [...filtered].sort((a, b) => b.stars - a.stars);

    return (
        <div>
            <PageHeader
                title="Trending"
                description="See what the GitHub community is excited about."
            />

            <div className="mb-6 rounded-xl border border-border bg-surface p-5">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                        <TrendingUp size={22} />
                    </div>
                    <div>
                        <h2 className="font-semibold">Trending repositories</h2>
                        <p className="text-xs text-text-secondary">
                            Popular projects ranked by total stars.
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    {[
                        { label: "Today", value: "daily" },
                        { label: "This week", value: "weekly" },
                        { label: "This month", value: "monthly" },
                    ].map((item) => (
                        <button
                            key={item.value}
                            onClick={() => setPeriod(item.value)}
                            className={`rounded-lg px-4 py-2 text-sm ${period === item.value
                                    ? "bg-surface-hover text-text-primary"
                                    : "text-text-secondary hover:bg-surface-hover"
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-text-secondary">
                    Trending {period === "daily" ? "today" : period === "weekly" ? "this week" : "this month"}
                </p>

                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none"
                >
                    {["All", "JavaScript", "TypeScript", "Python", "CSS"].map((item) => (
                        <option key={item}>{item}</option>
                    ))}
                </select>
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
                {loading.popularRepoLod ?
                    <>
                    <RepositorySkeleton />
                    <RepositorySkeleton />
                    </>
                    :
                
                sorted.map((repo, index) => (
                    <div key={repo.id} className="relative">
                        <div className="absolute -left-2 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-app text-xs font-bold">
                            {index + 1}
                        </div>

                        <RepositoryCard
                            repo={repo}
                            isSaved={savedIds.includes(repo.id)}
                            onToggleSave={onToggleSave}
                        />
                    </div>
                ))
            }
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-text-secondary">
                <Star size={14} /> Stars
                <GitFork size={14} className="ml-3" /> Forks
                <span className="ml-auto">Demo ranking — not live GitHub trends.</span>
            </div>
        </div>
    );
}