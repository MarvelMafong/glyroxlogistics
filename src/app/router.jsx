import { createBrowserRouter } from "react-router-dom";

/* Public pages */
import Home from "../pages/public/Home.jsx";
import TrackShipment from "../pages/public/TrackShipment.jsx";
import Quote from "../pages/public/Quote.jsx";
import Contact from "../pages/public/Contact.jsx";
import Blog from "../pages/public/Blog.jsx";
import BlogPost from "../pages/public/BlogPost.jsx";
import NotFound from "../pages/public/NotFound.jsx";

/* Admin pages */
import AdminLogin from "../pages/admin/AdminLogin.jsx";
import AdminGate from "../pages/admin/AdminGate.jsx";
import AdminLayout from "../pages/admin/AdminLayout.jsx";
import AdminDashboard from "../pages/admin/AdminDashboard.jsx";
import AdminShipments from "../pages/admin/AdminShipments.jsx";
import AdminCreateShipment from "../pages/admin/AdminCreateShipment.jsx";
import AdminStats from "../pages/admin/AdminStats.jsx";
import AdminShipmentDetail from "../pages/admin/AdminShipmentDetail.jsx";

const ADMIN_BASE = import.meta.env.VITE_ADMIN_PATH || "/gxr-admin";

export const router = createBrowserRouter([
  // public site
  { path: "/", element: <Home /> },
  { path: "/track", element: <TrackShipment /> },
  { path: "/quote", element: <Quote /> },
  { path: "/contact", element: <Contact /> },
  { path: "/blog", element: <Blog /> },
  { path: "/blog/:slug", element: <BlogPost /> },

  // admin login
  { path: `${ADMIN_BASE}`, element: <AdminLogin /> },

  // admin app
  {
    path: `${ADMIN_BASE}/app`,
    element: (
      <AdminGate>
        <AdminLayout />
      </AdminGate>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "dashboard", element: <AdminDashboard /> },
      { path: "shipments", element: <AdminShipments /> },
      { path: "create", element: <AdminCreateShipment /> },
      { path: "statistics", element: <AdminStats /> },
      { path: "shipments/:id", element: <AdminShipmentDetail /> },
    ],
  },

  // catch‑all
  { path: "*", element: <NotFound /> },
]);
