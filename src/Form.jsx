import { useState } from "react";

function Form({
  users,
  setUsers,
  name,
  setName,
  email,
  setEmail,
  tel,
  setTel,
  isEditing,
  setIsEditing,
  editUserId,
  setEditUserId,
}) {
  function addUpdateUser() {
    if (name && email && tel) {
      if (!isEditing) {
        setUsers([
          ...users,
          { id: Date.now(), name: name, email: email, tel: tel },
        ]);
        setName("");
        setEmail("");
        setTel("");
      } else {
        const updateUsers = users.map((u) =>
          u.id === editUserId ? { ...u, name, email, tel } : u
        );
        setUsers(updateUsers);
        setIsEditing(false);
        setEditUserId(null);
        setName("");
        setEmail("");
        setTel("");
      }
    } else {
      alert("you should fill all the inputs");
    }
  }

  return (
    <div className="formul">
      <h2>Utilisateur</h2>
      <section className="adding">
        <input
          type="text"
          placeholder="Fullname"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="number"
          placeholder="Phone number"
          value={tel}
          onChange={(e) => setTel(e.target.value)}
        />
        <button onClick={addUpdateUser}>
          {isEditing ? "Update" : "+ Add"}
        </button>
      </section>
    </div>
  );
}

function Liste({
  users,
  setUsers,
  setName,
  setEmail,
  setTel,
  isEditing,
  setIsEditing,
  editUserId,
  setEditUserId,
}) {
  function remove(id) {
    const newUsers = users.filter((e) => e.id !== id);
    setUsers(newUsers);
  }

  function updateFill(id, name, email, num) {
    setName(name);
    setEmail(email);
    setTel(num);
    setEditUserId(id);
    setIsEditing(true);
  }

  return (
    <>
      <h3>Users liste</h3>
      <table border="1">
        <tr>
          <th>ID</th>
          <th>Full Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Action</th>
        </tr>
        <tbody>
          {users.map((user) => (
            <tr>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.tel}</td>
              <td>
                <button
                  onClick={() =>
                    updateFill(user.id, user.name, user.email, user.tel)
                  }
                >
                  ✏️
                </button>
                <button onClick={() => remove(user.id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Form;

export { Liste };
