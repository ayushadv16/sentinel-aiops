import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Infrastructure from "./pages/Infrastructure";
import AIAssistant from "./pages/AIAssistant";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>

      <MainLayout>

        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route
            path="/infrastructure"
            element={<Infrastructure />}
          />

          <Route
            path="/assistant"
            element={<AIAssistant />}
          />

          <Route
            path="/alerts"
            element={<Alerts />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Routes>

      </MainLayout>

    </BrowserRouter>
  );
}

export default App;