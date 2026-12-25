import React from "react";
import { profile } from "../../profile";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading text-center mb-4">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p className="project-subtitle">
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }} className="gy-4">
          {profile.projects.map((project) => <Col key={project.title} md={6} xl={5} className="project-card"><ProjectCard isBlog={false} {...project} /></Col>)}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
