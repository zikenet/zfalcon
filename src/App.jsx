import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import FloatingNavigation from "./components/FloatingNavigation";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";
import StackPage from "./pages/StackPage";

export default function App() {
  const [theme, setTheme] = useState(
    () => window.localStorage.getItem("zfalcon-theme-v2") || "dark",
  );

  useEffect(() => {
    window.localStorage.setItem("zfalcon-theme-v2", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div
      data-theme={theme}
      className={`app-shell ${theme === "dark" ? "theme-dark" : ""} min-h-screen bg-[#f9f9fb] px-6 pb-8 pt-6 text-[#414150]`}
    >
      <main className="mx-auto flex w-full max-w-200 flex-col gap-6 pb-20">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/stack" element={<StackPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <FloatingNavigation
        theme={theme}
        onToggleTheme={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
      />
    </div>
  );
}
