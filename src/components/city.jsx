import React, { useEffect, useState } from "react";

function City() {
  let [f, setF] = useState("Hyderabad");

  useEffect(() => {
    if (f === "Hyderabad") {
      setF("Mumbai");
    } else {
      setF("Dubai");
    }
  }, []);

  return (
    <div>
      <h2>City: {f}</h2>
    </div>
  );
}

export default City;
