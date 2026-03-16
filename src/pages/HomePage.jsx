import React from "react";
import { Link } from "react-router-dom";
import maomao01 from "./images/maomao-01.jpg";

function HomePage() {
  return (
    <section className="page">
      <h1 className="page-title">Welcome to Blog Dog</h1>
      <p className="lead">
        Hello, I'm Cynthia, a software engineer based in Amsterdam.
      </p>
      <p>
        I write about software engineering, life, and the things that make
        life interesting.
      </p>
      <p>
        Start with the latest posts on the{" "}
        <Link to="/blog" className="text-link">
          Blog
        </Link>{" "}
        page, or learn more{" "}
        <Link to="/about" className="text-link">
          About me
        </Link>
        .
      </p>
      <figure className="home-image">
        <img src={maomao01} alt="A white dog resting on the grass." />
      </figure>
    </section>
  );
}

export default HomePage;

