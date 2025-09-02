import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  const activeStyle = { fontWeight: "bold", textDecoration: "underline" };

  return (
    <div style={{ fontFamily: "Arial", margin: 40 }}>
      <nav style={{ marginBottom: 20 }}>
        <NavLink to="/" style={({ isActive }) => isActive ? activeStyle : undefined}>
          Home
        </NavLink>{" "}
        |{" "}
        <NavLink to="/scraper" style={({ isActive }) => isActive ? activeStyle : undefined}>
          Scraper
        </NavLink>{" "}
        |{" "}
        <NavLink to="/login" style={({ isActive }) => isActive ? activeStyle : undefined}>
          Login
        </NavLink>
        |{" "}
        <NavLink to="/doc" style={({ isActive }) => isActive ? activeStyle : undefined}>
          Doc
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
