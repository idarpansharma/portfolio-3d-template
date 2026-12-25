import React from "react";
import { profile } from "../../profile";

const ITEMS = profile.timeline;

function Timeline() {
  return (
    <div className="about-timeline">
      <h2 className="about-timeline-title">Journey</h2>
      <ol className="about-timeline-list">
        {ITEMS.map((item) => (
          <li className="about-timeline-item" key={item.title}>
            <span className="about-timeline-dot" />
            <span className="about-timeline-period">{item.period}</span>
            <span className="about-timeline-role">{item.title}</span>
            <span className="about-timeline-place">{item.place}</span>
            <span className="about-timeline-note">{item.note}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Timeline;
