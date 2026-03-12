import React, { useState } from "react";
import upload from "../images/icon-upload.svg";
import { IoMdInformationCircleOutline } from "react-icons/io";

export default function FileUpload(props) {
  const { setDataForm, dataForm } = props;
  const [fileUpload, setFileUpload] = useState(false);
  const [fileUploadError, setFileUploadError] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files) {
      setDataForm({
        ...dataForm,
        avatar: e.target.files[0],
      });
    }

    if (
      (e.target.files[0].type === "image/png" ||
        e.target.files[0].type === "image/jpg") &&
      e.target.files[0].size < 5000000
    ) {
      setFileUpload(true);
    } else {
      setFileUploadError(true);
    }
  };

  // click to add
  const handleAvatarClick = () => {
    document.getElementById("fileInput").click();
  };

  // delete image
  const handleDelete = () => {
    setDataForm((prevData) => ({
      ...prevData,
      avatar: null,
    }));
    setFileUpload(false);
  };

  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="file-upload" className="text-neutral-0 text-5-medium">
        Upload Avatar
      </label>
      {fileUpload && (
        <div className="upload-avatar-container" tabIndex="0">
          {dataForm.avatar && (
            <img
              src={URL.createObjectURL(dataForm.avatar)}
              alt="upload icon image"
              className="avatar-uploaded-image"
            />
          )}
          <div className="uploaded-avatar-buttons-container">
            <button
              type="button"
              onClick={handleDelete}
              className="remove-avatar text-7"
            >
              Remove image
            </button>
            <button
              type="button"
              onClick={handleAvatarClick}
              className="change-avatar text-7"
            >
              Change image
            </button>
          </div>
        </div>
      )}
      {!fileUpload && (
        <>
          <div
            className="upload-container"
            tabIndex="0"
            onClick={handleAvatarClick}
          >
            <div className="upload-icon-container">
              <img
                src={upload}
                alt="upload icon image"
                className="upload-image"
              />
            </div>
            <p className="text-center text-Neutral-300 text-6">
              Drag and drop or click to upload
            </p>
            {!fileUploadError && <FileSuccess />}
          </div>
          {fileUploadError && <FileFail />}
        </>
      )}

      <input
        type="file"
        id="fileInput"
        style={{ display: "none" }}
        accept="image/png, image/jpeg"
        onChange={handleFileChange}
      ></input>
    </div>
  );
}

function FileSuccess() {
  return (
    <div className="flex gap-2 items-center">
      <IoMdInformationCircleOutline className="size-5 text-Neutral-300" />
      <p className=" text-Neutral-300 text-7">
        Upload your photo (JPG or PNG, max size: 5MB).
      </p>
    </div>
  );
}

function FileFail() {
  return (
    <div className="flex gap-2 items-center">
      <IoMdInformationCircleOutline className="size-5 text-Orange-500" />
      <p className=" text-Orange-500 text-7">
        File too large. Please upload a photo under 500KB.
      </p>
    </div>
  );
}
