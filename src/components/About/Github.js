import React from "react";
import { profile } from "../../profile";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

function Github() {
  if (!profile.social.github) return null;
  return (
    <Row
      style={{
        justifyContent: "center",
        paddingBottom: "10px",
      }}
    >
      <h1 className="project-heading pb-4" style={{ paddingBottom: "20px" }}>
        Days I <strong className="purple">Code</strong>
      </h1>
      <div className="github-calendar-container">
        <GitHubCalendar
          username={profile.social.github.split("/").filter(Boolean).pop()}
          blockSize={15}
          blockMargin={5}
          color="#cbb394"
          fontSize={16}
        />
      </div>
    </Row>
  );
}

export default Github;
