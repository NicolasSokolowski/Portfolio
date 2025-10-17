import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./ui/AppLayout";
import Home from "./pages/Home";
import Aboutme from "./pages/Aboutme";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import ToS from "./pages/ToS";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/home",
        element: <Home />
      },
      {
        path: "/aboutme",
        element: <Aboutme />
      },
      {
        path: "/projects",
        element: <Projects />
      },
      {
        path: "/services",
        element: <Services />
      },
      {
        path: "/contact",
        element: <Contact />
      },
      {
        path: "/tos",
        element: <ToS />
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
