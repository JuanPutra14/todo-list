package router

import (
	"net/http"
	"todo-app/controller"
	"todo-app/middleware"
)

func Setup() http.Handler {
	mux := http.NewServeMux()

	mux.HandleFunc("/register", controller.Register)
	mux.HandleFunc("/login", controller.Login)

	mux.Handle("/todos", middleware.Auth(http.HandlerFunc(controller.GetTodos)))
	mux.Handle("/create", middleware.Auth(http.HandlerFunc(controller.CreateTodo)))
	mux.Handle("/toggle", middleware.Auth(http.HandlerFunc(controller.Toggle)))
	mux.Handle("/delete", middleware.Auth(http.HandlerFunc(controller.Delete)))
	mux.Handle("/stats", middleware.Auth(http.HandlerFunc(controller.Stats)))

	return middleware.CORS(mux)
}