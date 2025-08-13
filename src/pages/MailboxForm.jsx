import { useState } from "react";
import { useNavigate } from "react-router";

const MailboxForm = ({setMailboxList}) => {
let navigate = useNavigate();
  const [newMailbox, setNewMailbox] = useState({boxSize:"", boxOwner: ""});

  function handleInputChange(event) {
    const { name, value } = event.target;
    setNewMailbox({ ...newMailbox, [name]: value });
  }
  function handleSubmit(event) {
    event.preventDefault();
    setMailboxList(previousMailboxes => [...previousMailboxes, {_id:previousMailboxes.length+1, ...newMailbox}]);
    setNewMailbox({boxSize:"", boxOwner: ""});
    navigate("/mailboxes")
  }
  return (
      <main>
        <h1>New Mailbox</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="owner">Enter a Boxholder:</label>
            <input
              type="text"
              id="owner"
              name="boxOwner"
              value={newMailbox.boxOwner}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label htmlFor="boxSize">Select a Box Size:</label>
            <select
              id="boxSize"
              name="boxSize"
              value={newMailbox.boxSize}
              onChange={handleInputChange}
            > 
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
            </select>
          </div>
          <button>Submit</button>
        </form>
      </main>
  );
}

export default MailboxForm

