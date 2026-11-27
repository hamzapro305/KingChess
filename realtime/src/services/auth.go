package services

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
	"time"
)

var ErrUnauthorized = errors.New("invalid or missing websocket token")

var backendAuthClient = &http.Client{
	Timeout: 5 * time.Second,
	CheckRedirect: func(*http.Request, []*http.Request) error {
		return http.ErrUseLastResponse
	},
}

func VerifySocketToken(rawToken string) (string, string, error) {
	token := strings.TrimSpace(strings.TrimPrefix(strings.TrimSpace(rawToken), "Bearer "))
	if token == "" {
		return "", "", ErrUnauthorized
	}

	backendURL := strings.TrimSpace(os.Getenv("BACKEND_URL"))
	if backendURL == "" {
		backendURL = "http://127.0.0.1:4000"
	}
	req, err := http.NewRequest(http.MethodGet, strings.TrimRight(backendURL, "/")+"/auth/verify", nil)
	if err != nil {
		return "", "", errors.New("invalid backend auth URL")
	}
	req.Header.Set("Authorization", "Bearer "+token)

	resp, err := backendAuthClient.Do(req)
	if err != nil {
		return "", "", fmt.Errorf("backend auth request to %s failed: %w", req.URL.Host, err)
	}
	defer resp.Body.Close()

	switch resp.StatusCode {
	case http.StatusUnauthorized, http.StatusForbidden:
		return "", "", ErrUnauthorized
	case http.StatusOK:
	default:
		return "", "", fmt.Errorf("backend auth returned HTTP %d", resp.StatusCode)
	}

	var user struct {
		ID    string `json:"id"`
		Email string `json:"email"`
	}
	body, err := io.ReadAll(io.LimitReader(resp.Body, 4097))
	if err != nil || len(body) > 4096 || json.Unmarshal(body, &user) != nil || strings.TrimSpace(user.ID) == "" {
		return "", "", errors.New("invalid backend auth response")
	}
	return user.ID, user.Email, nil
}
