
import apiInstance from "../apiInstance";

const languageColors = {
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Python: "#3572A5",
    Java: "#b07219",
    C: "#555555",
    "C++": "#f34b7d",
    HTML: "#e34c26",
    CSS: "#663399",
    Go: "#00ADD8",
    Rust: "#dea584",
};

// Format numbers: 195000 -> 195k
function formatNumber(number) {
    return new Intl.NumberFormat("en", {
        notation: "compact",
        maximumFractionDigits: 1,
    }).format(number);
}

// Format dates: 2 days ago, 3 weeks ago
function formatRelativeDate(date) {
    const seconds = Math.floor(
        (Date.now() - new Date(date).getTime()) / 1000
    );

    const units = [
        ["year", 31536000],
        ["month", 2592000],
        ["week", 604800],
        ["day", 86400],
        ["hour", 3600],
        ["minute", 60],
    ];

    const formatter = new Intl.RelativeTimeFormat("en", {
        numeric: "auto",
    });

    for (const [unit, value] of units) {
        if (seconds >= value) {
            return formatter.format(
                -Math.floor(seconds / value),
                unit
            );
        }
    }

    return "Just now";
}

export default async function getUserProfile(username = "torvalds") {
    const [profileRes, reposRes] = await Promise.all([
        apiInstance.get(`/users/${username}`),

        apiInstance.get("/search/repositories", {
            params: {
                q: `user:${username}`,
                sort: "stars",
                order: "desc",
                per_page: 3,
            },
        }),
    ]);

    const profile = profileRes.data;
    const repositories = reposRes.data.items;

    const user = {
        login: profile.login,
        name: profile.name || profile.login,
        bio: profile.bio,
        company: profile.company,
        location: profile.location,
        website: profile.blog,
        followers: profile.followers,
        following: profile.following,
        repos: profile.public_repos,
        avatar: profile.avatar_url,
        joined: new Date(profile.created_at).toLocaleDateString(
            "en-US",
            {
                year: "numeric",
                month: "long",
                day: "numeric",
            }
        ),
        profileUrl: profile.html_url,
    };

    const repos = repositories.map((repo) => ({
        name: repo.name,
        description: repo.description,
        language: repo.language,
        color: languageColors[repo.language] || "#8b949e",
        stars: formatNumber(repo.stargazers_count),
        forks: formatNumber(repo.forks_count),
        updated: formatRelativeDate(repo.updated_at),
        url: repo.html_url,
    }));

    return {
        user,
        repos,
    };
}
