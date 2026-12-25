import React from "react";
import { profile } from "../../profile";
import { Container, Row, Col } from "react-bootstrap";
import { AiFillInstagram } from "react-icons/ai";

const HIGHLIGHTS = profile.highlights;

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={{ span: 10, offset: 1 }} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>

            <div className="home-about-body intro-editorial">
              {profile.bio.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>

            <div className="intro-highlights" aria-label="Key highlights">
              {HIGHLIGHTS.map((item) => (
                <div className="intro-highlight-item" key={item.label}>
                  <span className="intro-highlight-label">{item.label}</span>
                  <span className="intro-highlight-value">{item.value}</span>
                  <span className="intro-highlight-meta">
                    {item.meta}
                    {item.href && (
                      <>
                        {" · "}
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="intro-highlight-link"
                        >
                          <AiFillInstagram className="intro-highlight-icon" />
                          {item.handle}
                        </a>
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
