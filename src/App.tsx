import { Route, Routes } from "react-router";
import { ExploreArtisans } from "./pages/ExploreArtisans";
import { ArtisanProfile } from "./pages/Profile";
import { AdminDashboard } from "./pages/AdminDashboard";
import Layout from "./components/Layout";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ExploreArtisans />} />
        <Route path="profile/:artisanId" element={<ArtisanProfile />} />
        <Route path="admin" element={<AdminDashboard />} />
      </Route>
    </Routes>
  );
}

export default App;
