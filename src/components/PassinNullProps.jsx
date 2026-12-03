
import React from "react";

function PassinNullProps({ name }) {
  return (
    <div className="card p-3">
      <h4>
        {name === null ? "Name not Available" : name}
      </h4>
    </div>
  );
}

export default PassinNullProps;
