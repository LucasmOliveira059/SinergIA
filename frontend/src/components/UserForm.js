import React, { useState } from 'react';
import axios from 'axios';

function UserForm({ onUserCreated, apiUrl }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); // Impede o recarregamento da página
    if (!name || !email) {
      alert('Por favor, preencha nome e e-mail.');
      return;
    }

    try {
      const newUser = { name, email };
      const response = await axios.post(apiUrl, newUser);
      onUserCreated(response.data); // Informa ao componente pai sobre o novo usuário
      // Limpa o formulário
      setName('');
      setEmail('');
    } catch (error) {
      console.error("Erro ao criar usuário:", error);
      alert("Falha ao criar usuário.");
    }
  };

  return (
    <div className="form-container">
      <h2>Cadastrar Novo Usuário</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome do Usuário"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Adicionar Usuário</button>
      </form>
    </div>
  );
}

export default UserForm;