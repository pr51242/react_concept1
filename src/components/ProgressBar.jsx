
import React from 'react';

function ProgressBar({ subject, color, percent }) {
  return (
    <div className="container">
      <div className="row">

        <div className="col-md-12">

          <h2>{subject}</h2>

          <div
            className="progress"
            role="progressbar"
            aria-label={subject}
            aria-valuenow={percent}
            aria-valuemin="0"
            aria-valuemax="100"
            style={{ height: "15px" }}
          >
            <div
              className="progress-bar"
              style={{
                width: `${percent}%`,
                backgroundColor: color
              }}
            >
              {percent}%
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProgressBar;
