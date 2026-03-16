import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./components/LandingPage";
import UploadPage from "./components/UploadPage";

import DashboardLayout from "./layout/DashboardLayout";

import Workspace from "./pages/dashboard/Workspace";
import Clusters from "./pages/dashboard/Clusters";
import Insights from "./pages/dashboard/Insights";
import Map2D from "./pages/dashboard/Map2D";
import Languages from "./pages/dashboard/Languages";
import DocChat from "./pages/dashboard/DocChat";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<LandingPage onGetStarted={() => window.location.href='/upload'} />} />

        <Route path="/upload" element={<UploadPage />} />

        <Route element={<DashboardLayout />}>

          <Route path="/workspace" element={<Workspace />} />
          <Route path="/clusters" element={<Clusters />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/map" element={<Map2D />} />
          <Route path="/languages" element={<Languages />} />
          <Route path="/docchat" element={<DocChat />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;