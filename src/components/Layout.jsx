import React from "react";
import { Link, NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  "nav-link" + (isActive ? " nav-link-active" : "");

function Layout({ children }) {
  return (
    <div className="app-root">
      <header className="site-header">
        <div className="container">
          <div className="site-header-inner">
            <Link to="/" className="site-title">
              Blog Dog
            </Link>
            <nav className="nav">
              <NavLink to="/" className={navLinkClass} end>
                Home
              </NavLink>
              <NavLink to="/blog" className={navLinkClass}>
                Blog
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>
            </nav>
          </div>
        </div>
      </header>
      <main className="site-main">
        <div className="container">{children}</div>
      </main>
      <footer className="site-footer">
        <div className="container">
          <p className="muted">
            © {new Date().getFullYear()} Cynthia Cai. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;

