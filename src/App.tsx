import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./ui/AppLayout";
import Home from "./pages/Home";
import Aboutme from "./pages/Aboutme";
import Projects from "./pages/Projects";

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
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
