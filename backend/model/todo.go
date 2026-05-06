package model

type Todo struct {
	ID      int    `json:"id"`
	Task    string `json:"task"`
	Status  string `json:"status"`
	DueDate string `json:"due_date"`
}