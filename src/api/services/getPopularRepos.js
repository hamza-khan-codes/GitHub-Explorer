import apiInstance from "../apiInstance"


export const getPopularRepos = async () => {
    const res = await apiInstance.get("/search/repositories?q=stars:>1000&sort=stars&order=desc")
    const formattedRepos = res.data.items.map((repo) => ({
        id: repo.id,
        name: repo.name,
        owner: repo.owner.login,
        avatar: repo.owner.avatar_url,
        description: repo.description || "No description provided.",
        updated: new Date(repo.updated_at).toLocaleDateString(),
        topics: repo.topics || [],
        language: repo.language || "Unknown",
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        issues: repo.open_issues_count,
    }));
    return {
        formattedRepos,
        res
    }
}
