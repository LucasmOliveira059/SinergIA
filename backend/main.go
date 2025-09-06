package main

import (
	"fmt"
	"log"
	"net/http"

	"nossoapp.com/backend/handler"
	"nossoapp.com/backend/store"

	"github.com/gorilla/mux"
	"github.com/rs/cors"
)

func main() {
	// Inicializa o nosso armazenamento
	userStore := store.NewUserStore()
	userHandler := handler.NewUserHandler(userStore)

	// Configura o roteador
	r := mux.NewRouter()
	r.Handle("/api/users", userHandler)

	// Configura o CORS para permitir que nosso frontend (em localhost:3000)
	// se comunique com nosso backend (em localhost:8080)
	c := cors.New(cors.Options{
		AllowedOrigins: []string{"http://localhost:3000"},
		AllowedMethods: []string{"GET", "POST", "OPTIONS"},
		AllowedHeaders: []string{"Content-Type"},
	})
	handler := c.Handler(r)

	fmt.Println("Servidor Go rodando na porta 8080...")
	log.Fatal(http.ListenAndServe(":8080", handler))
}
