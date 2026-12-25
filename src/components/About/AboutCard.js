import React from "react";
import { profile } from "../../profile";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>Hi, I’m <span className="purple">{profile.name}</span>.</p>
          {profile.bio.map((paragraph, index) => <p style={{ textAlign: "justify" }} key={index}>{paragraph}</p>)}
          <p>Outside of work, I’m passionate about:</p>
          <ul>{profile.interests.map(interest => <li className="about-activity" key={interest}><ImPointRight /> {interest}</li>)}</ul>
          <p className="about-quote">{profile.quote}</p>
          <footer className="blockquote-footer">{profile.name}</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
