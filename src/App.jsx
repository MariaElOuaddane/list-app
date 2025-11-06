import { useState } from "react";
import Form, { Liste } from "./Form.jsx";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tel, setTel] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [editUserId, setEditUserId] = useState(null);

  return (
    <div className="all">
      <Form
        users={users}
        setUsers={setUsers}
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        tel={tel}
        setTel={setTel}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        editUserId={editUserId}
        setEditUserId={setEditUserId}
      />
      <Liste
        users={users}
        setUsers={setUsers}
        setName={setName}
        setEmail={setEmail}
        setTel={setTel}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        editUserId={editUserId}
        setEditUserId={setEditUserId}
      />
    </div>
  );
}

export default App;
