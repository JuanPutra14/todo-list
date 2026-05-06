package main

import (
	"log"
	"net/http"
	"todo-app/config"
	"todo-app/router"
)

func main() {
	config.InitDB()

	log.Println("Server running :8080")
	http.ListenAndServe(":8080", router.Setup())
}