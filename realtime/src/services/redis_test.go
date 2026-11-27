package services

import "testing"

func TestSocketRedisOptionsAcceptsURLAndAddress(t *testing.T) {
	for _, test := range []struct {
		input string
		addr  string
		db    int
	}{
		{"", "localhost:6379", 0},
		{"127.0.0.1:6380", "127.0.0.1:6380", 0},
		{"redis://localhost:6379", "localhost:6379", 0},
		{"redis://localhost:6380/2", "localhost:6380", 2},
	} {
		options, err := socketRedisOptions(test.input)
		if err != nil || options.Addr != test.addr || options.DB != test.db {
			t.Fatalf("unexpected Redis options for %q: %v", test.input, err)
		}
	}
}
