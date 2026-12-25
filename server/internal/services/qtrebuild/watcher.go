package qtrebuild

import (
	"context"
	"encoding/json"
	"strings"
	"time"

	"github.com/duxlabs-dev/dux-docs/server/internal/log"
)

const (
	Topic     = "org.fedoraproject.prod.bodhi.update.complete.stable"
	EventType = "fedora-qt-update"
)

// Bodhi reports stable before the mirrors serve the new builds, and dux-repo checks
// the mirrors, so the same dispatch is sent again once they have caught up.
// Repeats are no-ops there once the rebuild has happened.
var defaultRetryDelays = []time.Duration{30 * time.Minute, 2 * time.Hour}

type Dispatcher interface {
	Dispatch(ctx context.Context, owner, repo, eventType string, payload any) error
}

type Watcher struct {
	owner    string
	repo     string
	packages map[string]struct{}
	dispatch Dispatcher
	retries  []time.Duration
}

type Payload struct {
	Source  string   `json:"source"`
	Topic   string   `json:"topic"`
	Update  string   `json:"update"`
	URL     string   `json:"url"`
	Release string   `json:"release"`
	DistTag string   `json:"dist_tag"`
	Builds  []string `json:"builds"`
	Attempt int      `json:"attempt"`
}

type bodhiMessage struct {
	Update struct {
		Alias  string `json:"alias"`
		URL    string `json:"url"`
		Builds []struct {
			NVR string `json:"nvr"`
		} `json:"builds"`
		Release struct {
			Name    string `json:"name"`
			DistTag string `json:"dist_tag"`
		} `json:"release"`
	} `json:"update"`
}

func NewWatcher(owner, repo string, packages []string, dispatch Dispatcher) *Watcher {
	watched := make(map[string]struct{}, len(packages))
	for _, p := range packages {
		if p = strings.TrimSpace(p); p != "" {
			watched[p] = struct{}{}
		}
	}
	return &Watcher{owner: owner, repo: repo, packages: watched, dispatch: dispatch, retries: defaultRetryDelays}
}

func (w *Watcher) Handle(ctx context.Context, topic string, body []byte) {
	if topic != Topic {
		return
	}

	payload, ok := w.match(topic, body)
	if !ok {
		return
	}

	log.Info("Fedora qt6 update reached stable, dispatching rebuild", "release", payload.Release, "builds", payload.Builds)
	w.send(ctx, payload, 1)
	if len(w.retries) > 0 {
		go w.resend(ctx, payload)
	}
}

func (w *Watcher) send(ctx context.Context, payload Payload, attempt int) {
	payload.Attempt = attempt
	if err := w.dispatch.Dispatch(ctx, w.owner, w.repo, EventType, payload); err != nil {
		log.Error("Failed to dispatch qt rebuild", "err", err, "update", payload.Update, "attempt", attempt)
	}
}

func (w *Watcher) resend(ctx context.Context, payload Payload) {
	var waited time.Duration
	for i, at := range w.retries {
		timer := time.NewTimer(at - waited)
		select {
		case <-ctx.Done():
			timer.Stop()
			return
		case <-timer.C:
		}
		waited = at
		log.Info("Dispatching qt rebuild again for mirror lag", "release", payload.Release, "update", payload.Update, "after", at)
		w.send(ctx, payload, i+2)
	}
}

func (w *Watcher) match(topic string, body []byte) (Payload, bool) {
	var msg bodhiMessage
	if err := json.Unmarshal(body, &msg); err != nil {
		log.Warn("Unparseable bodhi message", "err", err)
		return Payload{}, false
	}

	var builds []string
	for _, b := range msg.Update.Builds {
		if _, watched := w.packages[packageName(b.NVR)]; watched {
			builds = append(builds, b.NVR)
		}
	}
	if len(builds) == 0 {
		return Payload{}, false
	}

	return Payload{
		Source:  "fedora-messaging",
		Topic:   topic,
		Update:  msg.Update.Alias,
		URL:     msg.Update.URL,
		Release: msg.Update.Release.Name,
		DistTag: msg.Update.Release.DistTag,
		Builds:  builds,
	}, true
}

func packageName(nvr string) string {
	i := strings.LastIndexByte(nvr, '-')
	if i <= 0 {
		return ""
	}
	j := strings.LastIndexByte(nvr[:i], '-')
	if j <= 0 {
		return ""
	}
	return nvr[:j]
}
