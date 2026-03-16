import React from "react";
import aboutMePhoto from "./images/me-01.png";

function AboutPage() {
  return (
    <section className="page">
      <h1>About me</h1>
      <p className="lead">
        I am a young software engineer based in Amsterdam.
      </p>
      <p>
        I primarily work on backend services and data-intensive systems. I also
        do front-end development, machine learning, and geo-information technology.
      </p>
      <p>
        I love dogs, football and hiking. I spend my weekends in the forest.
      </p>
      <figure className="about-photo">
        <img src={aboutMePhoto} alt="Graduation photo." />
      </figure>
      <h1>About this blog</h1>
      <p>
        This is a small, fast, and focused space for writing blogs about tech
        learning, life, and anything else that seems worth capturing.
      </p>
      <p>Launch date: March 16, 2026</p>
    </section>
  );
}

export default AboutPage;

