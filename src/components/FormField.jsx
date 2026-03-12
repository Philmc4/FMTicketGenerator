import React, { useState } from "react";
import { IoMdInformationCircleOutline } from "react-icons/io";

export default function FormField({
  inputTitle,
  placeholder,
  id,
  inputType = "text",
  errorMessage,
  value,
  onChange,
}) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={id} className="text-neutral-0 text-5-medium">
        {inputTitle}
      </label>
      <input
        value={value}
        type={inputType}
        id={id}
        placeholder={placeholder}
        className={`form-text-input text-5-medium ${!errorMessage ? "border-1 border-Neutral-500" : "border-1 border-Orange-500"}`}
        onChange={onChange}
      />
      {errorMessage && <ErrorMessage errorMessage={errorMessage} />}
    </div>
  );
}

function ErrorMessage({ errorMessage }) {
  return (
    <div className="flex items-center gap-2">
      <IoMdInformationCircleOutline className="size-5 text-Orange-500" />
      <p className="text-7 text-Orange-500">{errorMessage}</p>
    </div>
  );
}
