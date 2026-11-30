-- Every enquiry sent from the landing page (see app/api/enquiry/route.ts).
CREATE TABLE IF NOT EXISTS enquiries (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at  timestamptz NOT NULL DEFAULT now(),
  name        text NOT NULL,
  phone       text NOT NULL,
  email       text,
  project     text NOT NULL,
  request     text NOT NULL,
  note        text,
  source      text NOT NULL
);

CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries (created_at DESC);
