import React from "react";
import snailImage from "../assets/snail.png";

export default function SnailProgress({ progress, completing = false }) {
  const value = Math.min(100, Math.max(0, progress));

  return (
    <div
      className={`snail-progress${completing ? " snail-completing" : ""}`}
      style={{ "--snail-fraction": value / 100 }}
      role="progressbar"
      aria-label="Website generation"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <div className="snail-lane" aria-hidden="true">
        <div className="snail-track">
          <div className="snail-fill" />
          <div className="snail-trail-sparks">
            <span className="snail-sparks"><i /><i /><i /></span>
          </div>
        </div>
        <div className="snail-runner">
          <img className="snail-image" src={snailImage} alt="" draggable="false" />
        </div>
      </div>
      <span className="snail-percent" aria-hidden="true">{value}%</span>
    </div>
  );
}
