import { NavLink } from "react-router";

const MailboxList = ({ mailboxList }) => {
  return (
    <main>
      <h1>Mailbox List</h1>
      <div>
        {mailboxList.map((mailbox) => (
          <NavLink to={`/mailboxes/${mailbox._id}`} key={mailbox._id}>
            Mailbox {mailbox._id}
          </NavLink>
        ))}
      </div>
    </main>
  );
};

export default MailboxList
