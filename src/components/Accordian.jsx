
import React from "react";

const Accordian = ({ id, title, content }) => {
  return (
    <div>
      <div className="accordion" id="accordionExample">

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#collapse${id}`}
              aria-expanded="true"
              aria-controls={`collapse${id}`}
            >
              {title}
            </button>
          </h2>

          <div
            id={`collapse${id}`}
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              {content}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Accordian;
