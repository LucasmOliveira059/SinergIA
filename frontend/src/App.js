import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import './App.css';

// URL da nossa API Go
const API_URL = 'http://localhost:8080/api/users';

function App() {
  const [users, setUsers] = useState([]);

  // Função para buscar os usuários da API
  const fetchUsers = async () => {
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data || []); // Garante que users seja sempre um array
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
    }
  };

  // useEffect é executado quando o componente é montado
  useEffect(() => {
    fetchUsers();
  }, []);

  // Função para lidar com a criação de um novo usuário
  const handleUserCreated = (newUser) => {
    // Adiciona o novo usuário à lista existente para uma UI mais rápida
    setUsers([...users, newUser]);
    // Ou, para garantir consistência, pode-se buscar a lista toda novamente:
    // fetchUsers();
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Plataforma Fitness MVP</h1>
      </header>
      <main>
        <UserForm onUserCreated={handleUserCreated} apiUrl={API_URL} />
        <UserList users={users} />
      </main>
    </div>
  );
}

export default App;