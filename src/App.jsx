import { BrowserRouter, Routes, Route } from "react-router";
import NavBar from "./components/NavBar";
import MailboxList from "./pages/MailboxList";
import MailboxForm from "./pages/MailboxForm";
import MailboxDetails from "./pages/MailboxDetails";
import { useState } from "react";

// src/App.jsx

const App = () => {
  const [mailboxList, setMailboxList] = useState([
    {
      _id: 1,
      boxSize: "Small",
      boxOwner: "Alex",
    },
    { _id: 2, boxSize: "Big", boxOwner: "Sam" },
  ]);
  return (
    <>
      <NavBar />
      <Routes>
        <Route
          index
          element={
            <main>
              <h1>Post Office</h1>
            </main>
          }
        />
        <Route
          path="new-mailbox"
          element={<MailboxForm setMailboxList={setMailboxList} />}
        />
        <Route
          path="mailboxes"
          element={<MailboxList mailboxList={mailboxList} />}
        />
        <Route
          path="mailboxes/:mailboxId"
          element={<MailboxDetails mailboxList={mailboxList} />}
        />
      </Routes>
    </>
  );
};

export default App;
