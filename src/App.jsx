import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import Layout from "./_components/Layout";
import HomePage from "./pages/Home";
import ContactPage from "./pages/Contact";
import FinancialServicesPage from "./pages/Finance";
import OurSitesPage from "./pages/OurSites";
import OurWorkPage from "./pages/OurWork";
import PartnersPage from "./pages/Partners";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "financial-services", element: <FinancialServicesPage /> },
      { path: "our-sites", element: <OurSitesPage /> },
      { path: "our-work", element: <OurWorkPage /> },
      { path: "partners", element: <PartnersPage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
