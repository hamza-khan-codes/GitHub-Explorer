
import apiInstance from "../apiInstance";

export default async function getSearchDevelopers(userName) {
    const query = userName?.trim();

    if (!query) return [];

    // 1. Search developers
    const searchRes = await apiInstance.get("/search/users", {
        params: {
            q: query,
            per_page: 10,
            page: 1,
        },
    });

    const developers = searchRes.data.items;

    // 2. Get complete details for each developer
    const formattedDevelopers = await Promise.all(
        developers.map(async (developer) => {
            const { data } = await apiInstance.get(
                `/users/${developer.login}`
            );

            // 3. Format the response
            return {
                id: data.id,
                name: data.name || data.login,
                username: data.login,
                bio: data.bio,
                location: data.location,
                followers: data.followers,
                repositories: data.public_repos,
                avatar: data.avatar_url,
                skills: [],
            };
        })
    );

    return formattedDevelopers;
}
