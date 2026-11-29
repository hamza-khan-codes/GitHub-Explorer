
import apiInstance from "../apiInstance";

export const getPopularDevelopers = async () => {
  // 1. Fetch popular developers
  const { data } = await apiInstance.get("/search/users", {
    params: {
      q: "followers:>1000",
      sort: "followers",
      order: "desc",
      per_page: 10,
    },
  });

  // 2. Fetch complete profile of each developer
  const developers = await Promise.all(
    data.items.map(async (developer) => {
      const { data: profile } = await apiInstance.get(
        `/users/${developer.login}`
      );

      // 3. Return formatted data
      return {
        id: profile.id,
        name: profile.name || profile.login,
        username: profile.login,
        bio: profile.bio,
        location: profile.location,
        followers: profile.followers,
        repositories: profile.public_repos,
        avatar: profile.avatar_url,
        skills: [],
      };
    })
  );

  return developers;
};
