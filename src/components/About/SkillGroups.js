import React from "react";
import { profile } from "../../profile";

const GROUPS = profile.skillGroups;

function SkillGroups() {
  return (
    <div className="skill-groups">
      {GROUPS.map((group) => (
        <div className="skill-group" key={group.title}>
          <h3 className="skill-group-title">{group.title}</h3>
          <div className="skill-group-chips">
            {group.skills.map((skill) => (
              <span className="skill-chip" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkillGroups;
