package middleware

import (
	"context"
	"net/http"
	"strings"
	"todo-app/utils"
)

type key string

const UserKey key = "user_id"

func Auth(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		token := strings.Split(r.Header.Get("Authorization"), "Bearer ")[1]
		userID := utils.ParseToken(token)

		ctx := context.WithValue(r.Context(), UserKey, userID)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}