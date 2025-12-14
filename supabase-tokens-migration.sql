-- Add Google OAuth token fields to subscriptions table
ALTER TABLE subscriptions
ADD COLUMN IF NOT EXISTS google_access_token TEXT,
ADD COLUMN IF NOT EXISTS google_refresh_token TEXT,
ADD COLUMN IF NOT EXISTS token_expiry BIGINT;

-- Add index for faster lookups
CREATE INDEX IF NOT EXISTS idx_subscriptions_google_email 
ON subscriptions(google_email);

-- Update RLS policies (if needed)
-- The existing "Allow all operations" policy should cover these new fields
