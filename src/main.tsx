import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import HomeView from "./pages/home/HomeView.tsx";
import ProjectView from "./pages/project/ProjectView.tsx";
import DetailProjectView from "./pages/project/detail/DetailProjectView.tsx";
import NotFoundComponent from "./components/NotFoundComponent.tsx";
import AboutView from "./pages/about/AboutView.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFoundComponent />,
    children: [
      {
        index: true,
        element: <HomeView />,
      },
      {
        path: "/project",
        children: [
          {
            index: true,
            element: <ProjectView />,
          },
          {
            path: ":id",
            element: <DetailProjectView />,
          },
        ],
      },
      {
        path: "/about",
        element: <AboutView />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
