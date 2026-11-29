import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import Home from "../pages/Home";
import Explore from "../pages/Explore";
import Repositories from "../pages/Repositories";
import Developers from "../pages/Developers";
import Trending from "../pages/Trending";
import Topics from "../pages/Topics";
import Collections from "../pages/Collections";
import SavedRepositories from "../pages/SavedRepositories";
import Settings from "../pages/Settings";

import { repositories } from "../data/mockData";
import UserProfile from "../pages/UserProfile";

export default function AppRoute() {
  const [savedIds, setSavedIds] = useState(
    () => repositories.filter((repo) => repo.saved).map((repo) => repo.id)
  );

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id)
        ? prev.filter((savedId) => savedId !== id)
        : [...prev, id]
    );
  };

  const sharedProps = {
    savedIds,
    onToggleSave: toggleSave,
  };

  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home {...sharedProps} />} />

        <Route path="/dev/:userId" element={<UserProfile {...sharedProps} />} />

        <Route path="/explore" element={<Explore {...sharedProps} />} />

        <Route
          path="/explore/repositories"
          element={<Repositories {...sharedProps} />}
        />

        <Route
          path="/explore/developers"
          element={<Developers />}
        />

        <Route
          path="/trending"
          element={<Trending {...sharedProps} />}
        />

        <Route
          path="/topics"
          element={<Topics {...sharedProps} />}
        />

        <Route
          path="/collections"
          element={<Collections />}
        />

        <Route
          path="/saved"
          element={<SavedRepositories {...sharedProps} />}
        />

        <Route path="/settings" element={<Settings />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  );
}

