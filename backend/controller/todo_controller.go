package controller

import (
	"encoding/json"
	"net/http"
	"strconv"
	"todo-app/middleware"
	"todo-app/repository"
)

func GetTodos(w http.ResponseWriter, r *http.Request) {
	userID := r.Context().Value(middleware.UserKey).(int)

	page, _ := strconv.Atoi(r.URL.Query().Get("page"))
	limit := 5
	offset := (page - 1) * limit

	status := r.URL.Query().Get("status")
	start := r.URL.Query().Get("start_date")
	end := r.URL.Query().Get("end_date")

	data := repository.GetTodos(userID, limit, offset, status, start, end)
	json.NewEncoder(w).Encode(data)
}

func CreateTodo(w http.ResponseWriter, r *http.Request) {
	userID := r.Context().Value(middleware.UserKey).(int)

	var b map[string]string
	json.NewDecoder(r.Body).Decode(&b)

	repository.CreateTodo(userID, b["task"], b["due_date"])
}

func Toggle(w http.ResponseWriter, r *http.Request) {
	id, _ := strconv.Atoi(r.URL.Query().Get("id"))
	repository.Toggle(id)
}

func Delete(w http.ResponseWriter, r *http.Request) {
	id, _ := strconv.Atoi(r.URL.Query().Get("id"))
	repository.Delete(id)
}