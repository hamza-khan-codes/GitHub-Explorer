
const ROUTES = {
  HOME: "/",
  EXPLORE: "/explore",
  DEVELOPERS: "/explore/developers",
  REPOSITORIES: "/explore/repositories",
  TRENDING: "/trending",

  REPOSITORY_DETAILS: "/repos/:owner/:repo",
  DEVELOPER_PROFILE: "/users/:username",

  TOPICS: "/topics",
  COLLECTIONS: "/collections",
  SAVED: "/saved",
  SEARCH: "/search",

  SETTINGS: "/settings",
  // USERPROFILE:(userId)=> `/user/:${userId}`
  USERPROFILE:`/user/:userId`
};

export default ROUTES;
