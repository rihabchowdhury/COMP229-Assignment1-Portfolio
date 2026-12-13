
import React from "react";
import webDevelopmentImage from "../assets/web-development.png";

function Services() {
  return (
    <section
      id="services"
      className="services-section"
    >
      <h1>My Services</h1>

      <p>
        Here are some areas of software development
        that I am learning and developing skills in.
      </p>

      {/* Web Development Banner Image */}
      <div className="services-image-container">
        <img
          src={webDevelopmentImage}
          alt="Web developer working on a computer"
          className="services-banner-image"
        />
      </div>

      {/* Services Cards */}
      <div className="services-container">

        {/* Service 1 */}
        <div className="service-card">
          <h2>Web Development</h2>

          <p>
            Creating responsive and user-friendly
            websites using HTML, CSS, JavaScript,
            and React.
          </p>
        </div>

        {/* Service 2 */}
        <div className="service-card">
          <h2>Application Development</h2>

          <p>
            Developing software applications
            using Java, Node.js, and Express.js.
          </p>
        </div>

        {/* Service 3 */}
        <div className="service-card">
          <h2>Database Management</h2>

          <p>
            Working with SQL and MongoDB to
            organize, store, and manage data
            for software applications.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Services;
