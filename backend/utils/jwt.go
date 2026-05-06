package utils

import (
	"time"

	"github.com/golang-jwt/jwt/v5"
)

var SECRET = []byte("SECRET_KEY")

func GenerateAccess(userID int) string {
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id": userID,
		"exp": time.Now().Add(time.Hour * 24).Unix(),
	})
	t, _ := token.SignedString(SECRET)
	return t
}

func GenerateRefresh(userID int) string {
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id": userID,
		"exp": time.Now().Add(time.Hour * 24 * 7).Unix(),
	})
	t, _ := token.SignedString(SECRET)
	return t
}

func ParseToken(tokenStr string) int {
	token, _ := jwt.Parse(tokenStr, func(t *jwt.Token) (interface{}, error) {
		return SECRET, nil
	})
	claims := token.Claims.(jwt.MapClaims)
	return int(claims["user_id"].(float64))
}