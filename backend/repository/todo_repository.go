package repository

import (
	"todo-app/config"
	"todo-app/model"
)

func GetTodos(userID, limit, offset int, status, start, end string) []model.Todo {
	query := "SELECT id,task,status,due_date FROM todos WHERE user_id=?"
	args := []interface{}{userID}

	if status != "" {
		query += " AND status=?"
		args = append(args, status)
	}
	if start != "" && end != "" {
		query += " AND due_date BETWEEN ? AND ?"
		args = append(args, start, end)
	}

	query += " LIMIT ? OFFSET ?"
	args = append(args, limit, offset)

	rows, _ := config.DB.Query(query, args...)
	var data []model.Todo

	for rows.Next() {
		var t model.Todo
		rows.Scan(&t.ID, &t.Task, &t.Status, &t.DueDate)
		data = append(data, t)
	}
	return data
}

func CreateTodo(userID int, task, due string) {
	config.DB.Exec("INSERT INTO todos(task,due_date,status,user_id) VALUES(?,?, 'pending',?)", task, due, userID)
}

func Toggle(id int) {
	config.DB.Exec("UPDATE todos SET status = IF(status='pending','done','pending') WHERE id=?", id)
}

func Delete(id int) {
	config.DB.Exec("DELETE FROM todos WHERE id=?", id)
}