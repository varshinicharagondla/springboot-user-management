import { useState } from "react";

function Dashboard() {
  const [users, setUsers] = useState([
    { name: "Varshini", email: "varshini@gmail.com" },
    { name: "Alex", email: "alex@gmail.com" },
    { name: "John", email: "john@gmail.com" }
  ]);

  const deleteUser = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>User List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={index}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button onClick={() => deleteUser(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
