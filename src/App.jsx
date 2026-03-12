import Logo from "./components/Logo";
import YourJourneyText from "./components/YourJourneyText";
import InputForm from "./components/InputForm";
import CongratsText from "./components/CongratsText";
import CompletedTicket from "./components/CompletedTicket";
import { useState } from "react";

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [dataForm, setDataForm] = useState({
    fullName: "",
    emailAddress: "",
    githubUserName: "",
    avatar: null,
  });

  const handleFormSubmit = (formData) => {
    setDataForm(formData);
    setIsSubmitted(true);
  };

  return (
    <main>
      <Logo />
      {isSubmitted && (
        <>
          <CongratsText dataForm={dataForm} />
          <CompletedTicket dataForm={dataForm} />
        </>
      )}
      {!isSubmitted && (
        <>
          <YourJourneyText />
          <InputForm
            onFormSubmit={handleFormSubmit}
            setDataForm={setDataForm}
            dataForm={dataForm}
          />
        </>
      )}
    </main>
  );
}

export default App;
