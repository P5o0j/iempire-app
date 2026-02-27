import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import Layout from "./_components/Layout";
import HomePage from "./pages/Home";
import ContactPage from "./pages/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "contact", element: <ContactPage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
