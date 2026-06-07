/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout.tsx";
import { Home } from "./components/pages/Home.tsx";
// We'll create these shortly
import { About } from "./components/pages/About.tsx";
import { StoriesPage } from "./components/pages/StoriesPage.tsx";
import { CommunityPage } from "./components/pages/CommunityPage.tsx";
import { JournalPage } from "./components/pages/JournalPage.tsx";
import { WearPage } from "./components/pages/WearPage.tsx";
import { SupportPage } from "./components/pages/SupportPage.tsx";
import { MediaPage } from "./components/pages/MediaPage.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="stories" element={<StoriesPage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="journal" element={<JournalPage />} />
          <Route path="wear" element={<WearPage />} />
          <Route path="support" element={<SupportPage />} />
          <Route path="media" element={<MediaPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
