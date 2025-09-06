import React from 'react';

function UserList({ users }) {
  return (
    <div className="list-container">
      <h2>Usuários Cadastrados</h2>
      {users.length === 0 ? (
        <p>Nenhum usuário cadastrado ainda.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>FIT Points</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.fitPoints}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserList;