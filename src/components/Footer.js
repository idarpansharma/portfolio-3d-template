import React from "react";
import { profile } from "../profile";
import { Container, Row, Col } from "react-bootstrap";
import {
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Footer() {
  let date = new Date();
  let year = date.getFullYear();
  return (
    <Container fluid className="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <h3>Portfolio by {profile.name}</h3>
        </Col>
        <Col md="4" className="footer-copywright">
          <h3>© {year} {profile.name} · <a href="https://github.com/idarpansharma/portfolio-3d-template" target="_blank" rel="noreferrer">Template by Darpan Decoded</a></h3>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            {profile.social.instagram && <li className="social-icons">
              <a
                href={profile.social.instagram}
                style={{ color: "white" }}
                target="_blank" 
                rel="noopener noreferrer"
                className="icon-colour footer-social-icons"
              >
                <AiFillInstagram />
              </a>
            </li>}
            {profile.social.linkedin && <li className="social-icons">
              <a
                href={profile.social.linkedin}
                style={{ color: "white" }}
                target="_blank" 
                rel="noopener noreferrer"
                className="icon-colour footer-social-icons"
              >
                <FaLinkedinIn />
              </a>
            </li>}
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;
