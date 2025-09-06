package store

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"sync"

	"nossoapp.com/backend/model"
)

// UserStore gerencia os usuários em memória
type UserStore struct {
	mu    sync.Mutex
	users map[string]model.User
}

// NewUserStore cria uma nova instância do nosso armazenamento de usuários
func NewUserStore() *UserStore {
	return &UserStore{
		users: make(map[string]model.User),
	}
}

// CreateUser adiciona um novo usuário ao nosso "banco de dados"
func (s *UserStore) CreateUser(user model.User) (model.User, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	// Gera um ID simples e aleatório
	b := make([]byte, 8)
	rand.Read(b)
	user.ID = hex.EncodeToString(b)

	user.FitPoints = 0 // Usuários começam com 0 pontos

	s.users[user.ID] = user
	fmt.Printf("Usuário criado: %+v\n", user)
	return user, nil
}

// GetUsers retorna a lista de todos os usuários
func (s *UserStore) GetUsers() ([]model.User, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	var userList []model.User
	for _, user := range s.users {
		userList = append(userList, user)
	}
	fmt.Println("Listando todos os usuários...")
	return userList, nil
}
