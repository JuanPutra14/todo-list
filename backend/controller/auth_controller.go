package controller

import (
	"encoding/json"
	"net/http"
	"strings"
	"todo-app/repository"
	"todo-app/utils"
)

func Register(w http.ResponseWriter, r *http.Request) {
	var b map[string]string

	err := json.NewDecoder(r.Body).Decode(&b)
	if err != nil {
		http.Error(w, "invalid json: "+err.Error(), 400)
		return
	}


	if b["username"] == "" || b["password"] == "" {
		http.Error(w, "username/password kosong", 400)
		return
	}

	hash, err := utils.HashPassword(b["password"])
	if err != nil {
		http.Error(w, err.Error(), 500)
		return
	}

	err = repository.CreateUser(b["username"], hash)
	if err != nil {
		println("ERROR DB:", err.Error())

		if strings.Contains(err.Error(), "Duplicate") {
			http.Error(w, "username sudah ada", 400)
			return
		}

		http.Error(w, err.Error(), 500)
		return
	}

	w.Write([]byte("OK"))
}
func Login(w http.ResponseWriter, r *http.Request) {
	var b map[string]string

	err := json.NewDecoder(r.Body).Decode(&b)
	if err != nil {
		http.Error(w, "invalid json", 400)
		return
	}

	id, hash, err := repository.GetUser(b["username"])
	if err != nil {
		println("USER NOT FOUND / DB ERROR:", err.Error())
		http.Error(w, "user tidak ditemukan", 401)
		return
	}

	
	if !utils.CheckPassword(hash, b["password"]) {
		http.Error(w, "password salah", 401)
		return
	}

	json.NewEncoder(w).Encode(map[string]string{
		"access":  utils.GenerateAccess(id),
		"refresh": utils.GenerateRefresh(id),
	})
}