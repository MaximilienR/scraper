import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  const styles = {
    container: {
      fontFamily: "Arial, sans-serif",
      margin: "40px",
    },
    nav: {
      marginBottom: "20px",
    },
    link: {
      textDecoration: "none",
      color: "black",
      margin: "0 5px",
      transition: "color 0.3s, fontWeight 0.3s",
    },
    activeLink: {
      fontWeight: "bold",
      textDecoration: "underline",
    },
    hover: {
      color: "#007bff",
    },
  };

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <NavLink
          to="/"
          style={({ isActive }) => (isActive ? { ...styles.link, ...styles.activeLink } : styles.link)}
        >
          Home
        </NavLink>
        |
        <NavLink
          to="/scraper"
          style={({ isActive }) => (isActive ? { ...styles.link, ...styles.activeLink } : styles.link)}
        >
          Scraper
        </NavLink>
        |
        <NavLink
          to="/login"
          style={({ isActive }) => (isActive ? { ...styles.link, ...styles.activeLink } : styles.link)}
        >
          Login
        </NavLink>
        |
        <NavLink
          to="/doc"
          style={({ isActive }) => (isActive ? { ...styles.link, ...styles.activeLink } : styles.link)}
        >
          Doc
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
