package repository

import (
	"todo-app/config"

	"database/sql"
)
func CreateUser(username, password string) error {
	_, err := config.DB.Exec(
		"INSERT INTO users(username,password) VALUES(?,?)",
		username, password,
	)

	return err
}
func GetUser(username string) (int, string, error) {
	var id int
	var pass string

	err := config.DB.QueryRow(
		"SELECT id,password FROM users WHERE username=?",
		username,
	).Scan(&id, &pass)

	if err == sql.ErrNoRows {
		return 0, "", err
	}

	if err != nil {
		return 0, "", err
	}

	return id, pass, nil
}