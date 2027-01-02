import { Route, Routes } from "react-router-dom";
import Navbar from "./components/navbar.tsx";
import Blank from "./pages/blank.tsx"
import RequireAuth  from "./components/requireAuth.tsx";
import AuthPage from "./pages/auth.tsx";
import NotificationsPage from "./pages/notifications.tsx";

export function App() {
  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route element={<RequireAuth/>}>
      <Route path="/business" element={<Blank />} />
      <Route path="/brand" element={<Blank/>} />
        <Route element={<Navbar />}>
          <Route path="/" element={<Blank />} />
          <Route path="/campaigns" element={<Blank />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<Blank />} />
        </Route>
      </Route>

    </Routes>
  );
}

export default App;
