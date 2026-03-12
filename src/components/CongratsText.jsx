import React from "react";

export default function CongratsText(props) {
  const { dataForm } = props;
  const { fullName, emailAddress } = dataForm;
  return (
    <div className="congrats-text-container">
      <h1 className="text-neutral-0 text-1 text-center">
        Congrats, <span className="completed-text-color">{fullName}! </span>
        Your ticket is ready.
      </h1>
      <p className="text-center text-4 text-Neutral-300 congrats-lower-text">
        We've emailed your ticket to
        <span className="text-Orange-500"> {emailAddress} </span>
        and will send updates in the run up to the event.
      </p>
    </div>
  );
}
