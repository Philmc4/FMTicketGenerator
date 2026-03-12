import React, { useState } from "react";
import FileUpload from "./FileUpload";
import FormField from "./FormField";

export default function InputForm(props) {
  const { onFormSubmit, setDataForm, dataForm } = props;
  const { fullName, emailAddress, githubUserName, avatar } = dataForm;

  // const [dataForm, setDataForm] = useState({
  //   fullName: "",
  //   emailAddress: "",
  //   githubUserName: "",
  //   avatar: null,
  // });
  const [errors, setErrors] = useState({
    fullName: null,
    emailAddress: null,
    githubUsername: null,
    avatar: null,
  });

  const handleNameChange = (e) => {
    setDataForm({ ...dataForm, fullName: e.target.value });
  };
  const handleEmailChange = (e) => {
    setDataForm({ ...dataForm, emailAddress: e.target.value });
  };
  const handleGithubChange = (e) => {
    setDataForm({ ...dataForm, githubUserName: e.target.value });
  };

  const isFormValid = () => {
    const newErrors = {
      fullName: "",
      emailAddress: "",
      githubUserName: "",
      avatar: null,
    };
    let isValid = true;

    // validate full name
    if (!dataForm.fullName) {
      newErrors.fullName = "Full name is required";
      isValid = false;
    }

    // validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(dataForm.emailAddress)) {
      newErrors.emailAddress = "Please enter a valid email address";
      isValid = false;
    }

    // validate github username
    if (!dataForm.githubUserName) {
      newErrors.githubUserName = "Please enter a valid GitHub username.";
      isValid = false;
    }

    // // validate avatar
    // if (!dataForm.avatar) {
    //   newErrors.avatar = "Please upload an avatar";
    //   isValid = false;
    // }

    setErrors(newErrors);
    return isValid;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const isValid = isFormValid();

    if (isValid) {
      onFormSubmit(dataForm);
    }
  };

  return (
    <div className="main-form-container">
      <form action="" onSubmit={onSubmit} className="flex flex-col gap-6">
        <FileUpload dataForm={dataForm} setDataForm={setDataForm} />
        <FormField
          inputTitle={"Full Name"}
          id={"full-name"}
          errorMessage={errors.fullName}
          autoComplete="name"
          value={dataForm.fullName}
          onChange={handleNameChange}
        />
        <FormField
          inputTitle={"Email Address"}
          id={"email-address"}
          placeholder={"example@email.com"}
          inputType="email"
          errorMessage={errors.emailAddress}
          value={dataForm.emailAddress}
          onChange={handleEmailChange}
        />
        <FormField
          inputTitle={"GitHub Username"}
          id={"github-username"}
          placeholder={"@yourusername"}
          errorMessage={errors.githubUserName}
          value={dataForm.githubUserName}
          onChange={handleGithubChange}
        />
        <button type="submit" className="form-button">
          Generate My Ticket
        </button>
      </form>
    </div>
  );
}
