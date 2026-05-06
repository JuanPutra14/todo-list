package controller

import (
	"encoding/json"
	"net/http"
	"todo-app/config"
	"todo-app/middleware"
)

func Stats(w http.ResponseWriter, r *http.Request) {
	userID := r.Context().Value(middleware.UserKey).(int)

	var p, d, o int

	config.DB.QueryRow("SELECT COUNT(*) FROM todos WHERE user_id=? AND status='pending'", userID).Scan(&p)
	config.DB.QueryRow("SELECT COUNT(*) FROM todos WHERE user_id=? AND status='done'", userID).Scan(&d)
	config.DB.QueryRow("SELECT COUNT(*) FROM todos WHERE user_id=? AND due_date < CURDATE() AND status='pending'", userID).Scan(&o)

	json.NewEncoder(w).Encode(map[string]int{
		"pending": p,
		"done": d,
		"overdue": o,
	})
}