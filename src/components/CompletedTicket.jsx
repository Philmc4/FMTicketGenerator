import logoMark from "../images/logo-mark.svg";
// import Avatar from "../images/image-avatar.jpg";
import Github from "../images/icon-github.svg";

export default function CompletedTicket(props) {
  const { dataForm } = props;
  const { fullName, githubUserName, avatar } = dataForm;

  let number = Math.floor(10000 + Math.random() * 90000);

  return (
    <div className="completed-ticket-container">
      <p className="ticket-number-text text-3-number text-Neutral-500">
        #{number}
      </p>

      <div className="flex gap-4 items-start">
        <img src={logoMark} alt="logo mark" className="pt-2" />
        <div className="flex flex-col gap-3">
          <h2 className=" text-neutral-0 text-2">Coding Conf</h2>
          <p className="text-6 text-Neutral-300">Jan 31, 2025 / Austin, TX</p>
        </div>
      </div>
      <div className="flex gap-4 items-center">
        <img
          src={URL.createObjectURL(dataForm.avatar)}
          alt="avatar image"
          className="ticket-generated-image"
        />
        <div className="flex flex-col gap-2">
          <h3 className=" text-neutral-0 text-3">{fullName}</h3>
          <div className="flex gap-2.5 items-center">
            <img src={Github} alt="GitHub logo image" className="" />
            <p className="text-6 text-Neutral-300">@{githubUserName}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
