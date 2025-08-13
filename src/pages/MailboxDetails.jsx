// src/components/MailboxDetails/MailboxDetails.jsx
import { useParams } from "react-router";
const MailboxDetails = ({mailboxList}) => {


const { mailboxId } = useParams();
const selectedBox = mailboxList.find(
  (mailbox) => mailbox._id === Number(mailboxId)
);
if (!selectedBox){
    return (<h1>Mailbox Not Found!</h1>)
}
return(
    <main>
        <h1>Mailbox {selectedBox._id}</h1>
        <h3>Details</h3>
        <div>Boxholder: {selectedBox.boxOwner}</div>
        <div>Box Size: {selectedBox.boxSize}</div>
    </main>
)
}

export default MailboxDetails