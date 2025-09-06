package model

// User representa a estrutura de um usuário no sistema
type User struct {
	ID        string `json:"id"`
	Name      string `json:"name"`
	Email     string `json:"email"`
	FitPoints int    `json:"fitPoints"`
}
