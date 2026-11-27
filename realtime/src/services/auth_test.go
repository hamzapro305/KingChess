package services

import (
	"errors"
	"io"
	"net/http"
	"strings"
	"testing"
)

type authTestTransport func(*http.Request) (*http.Response, error)

func (transport authTestTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	return transport(req)
}

func TestVerifySocketTokenUsesBackendDecision(t *testing.T) {
	originalTransport := backendAuthClient.Transport
	t.Cleanup(func() { backendAuthClient.Transport = originalTransport })
	t.Setenv("BACKEND_URL", "http://backend.test/")

	for _, test := range []struct {
		name         string
		status       int
		body         string
		unauthorized bool
	}{
		{"accepted", http.StatusOK, `{"id":"player-123","email":"player@example.com"}`, false},
		{"rejected", http.StatusUnauthorized, "", true},
		{"backend unavailable", http.StatusServiceUnavailable, "", false},
		{"missing identity", http.StatusOK, `{"email":"player@example.com"}`, false},
	} {
		t.Run(test.name, func(t *testing.T) {
			backendAuthClient.Transport = authTestTransport(func(req *http.Request) (*http.Response, error) {
				if req.Method != http.MethodGet || req.URL.String() != "http://backend.test/auth/verify" {
					t.Errorf("unexpected verification request: %s %s", req.Method, req.URL.Path)
				}
				if req.Header.Get("Authorization") != "Bearer backend-issued-token" {
					t.Error("missing backend bearer token")
				}
				return &http.Response{
					StatusCode: test.status,
					Body:       io.NopCloser(strings.NewReader(test.body)),
				}, nil
			})

			id, email, err := VerifySocketToken("backend-issued-token")
			if test.name == "accepted" {
				if err != nil || id != "player-123" || email != "player@example.com" {
					t.Fatalf("unexpected verified identity: %q, %q, %v", id, email, err)
				}
				return
			}
			if err == nil || id != "" || email != "" || errors.Is(err, ErrUnauthorized) != test.unauthorized {
				t.Fatalf("unexpected rejection: %q, %q, %v", id, email, err)
			}
		})
	}
}
