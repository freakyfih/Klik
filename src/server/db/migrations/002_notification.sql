ALTER TABLE users DROP COLUMN avatar_url;

CREATE TABLE notifications (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  important BOOL DEFAULT FALSE,
  agent_id TEXT,
  action TEXT,
  walkthrough_required BOOL DEFAULT FALSE,
  read BOOL NOT NULL DEFAULT TRUE,
  deadline TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_action_pair CHECK (
          (agent_id IS NULL AND action IS NULL)
          OR
          (agent_id IS NOT NULL AND action IS NOT NULL)
      )
);

CREATE TABLE chat (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    initial_action TEXT NOT NULL,
);

CREATE TABLE message (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    chat_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    ai_sent BOOLEAN NOT NULL,
    content JSONB NOT NULL,
    completion INT NOT NULL DEFAULT 0,
)
