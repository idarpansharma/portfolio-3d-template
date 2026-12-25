import React from "react";
import { profile } from "../../profile";

const GROUPS = profile.toolGroups;

function Toolstack() {
  return (
    <div className="skill-groups">
      {GROUPS.map((group) => (
        <div className="skill-group" key={group.title}>
          <h3 className="skill-group-title">{group.title}</h3>
          <div className="skill-group-chips">
            {group.tools.map((tool) => {
              const name = typeof tool === "string" ? tool : tool.name;
              const icon = typeof tool === "string" ? null : tool.icon;
              return (
                <span className="skill-chip" key={name}>
                  {icon && (
                    <img src={icon} alt="" className="skill-chip-icon" />
                  )}
                  {name}
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Toolstack;
