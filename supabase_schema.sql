-- Supabase Schema & Row Level Security Policies for Ritik Kumar's Portfolio
-- Admin Email: ritikchauhan32132@gmail.com

-- 1. Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on Contact Messages
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Drop any existing policies to prevent conflicts
DROP POLICY IF EXISTS "Allow public insert into contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow authenticated read contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow authenticated update contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow authenticated delete contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow admin read contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow admin update contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow admin delete contact_messages" ON contact_messages;

-- PUBLIC: Anyone can submit a contact message
CREATE POLICY "Allow public insert into contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- ADMIN ONLY: Only the intended admin account can read contact messages
CREATE POLICY "Allow admin read contact_messages"
ON contact_messages FOR SELECT
TO authenticated
USING (
  (auth.jwt() ->> 'email') = 'ritikchauhan32132@gmail.com'
);

-- ADMIN ONLY: Only the intended admin account can update contact messages (mark read)
CREATE POLICY "Allow admin update contact_messages"
ON contact_messages FOR UPDATE
TO authenticated
USING (
  (auth.jwt() ->> 'email') = 'ritikchauhan32132@gmail.com'
);

-- ADMIN ONLY: Only the intended admin account can delete contact messages
CREATE POLICY "Allow admin delete contact_messages"
ON contact_messages FOR DELETE
TO authenticated
USING (
  (auth.jwt() ->> 'email') = 'ritikchauhan32132@gmail.com'
);


-- 2. Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    tagline TEXT,
    description TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    tags TEXT[] DEFAULT '{}',
    github_url TEXT,
    live_url TEXT,
    image TEXT,
    featured BOOLEAN DEFAULT FALSE,
    highlights TEXT[] DEFAULT '{}',
    metrics TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on Projects
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Drop existing policies
DROP POLICY IF EXISTS "Allow public read projects" ON projects;
DROP POLICY IF EXISTS "Allow authenticated manage projects" ON projects;
DROP POLICY IF EXISTS "Allow admin manage projects" ON projects;

-- PUBLIC: Anyone can read projects
CREATE POLICY "Allow public read projects"
ON projects FOR SELECT
TO anon, authenticated
USING (true);

-- ADMIN ONLY: Only the intended admin account can insert, update, or delete projects
CREATE POLICY "Allow admin manage projects"
ON projects FOR ALL
TO authenticated
USING (
  (auth.jwt() ->> 'email') = 'ritikchauhan32132@gmail.com'
)
WITH CHECK (
  (auth.jwt() ->> 'email') = 'ritikchauhan32132@gmail.com'
);


-- 3. Certificates Table
CREATE TABLE IF NOT EXISTS certificates (
    id TEXT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    organization VARCHAR(255) NOT NULL,
    issue_date VARCHAR(50),
    credential_url TEXT,
    image TEXT,
    skills TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on Certificates
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

-- Drop existing policies
DROP POLICY IF EXISTS "Allow public read certificates" ON certificates;
DROP POLICY IF EXISTS "Allow authenticated manage certificates" ON certificates;
DROP POLICY IF EXISTS "Allow admin manage certificates" ON certificates;

-- PUBLIC: Anyone can read certificates
CREATE POLICY "Allow public read certificates"
ON certificates FOR SELECT
TO anon, authenticated
USING (true);

-- ADMIN ONLY: Only the intended admin account can insert, update, or delete certificates
CREATE POLICY "Allow admin manage certificates"
ON certificates FOR ALL
TO authenticated
USING (
  (auth.jwt() ->> 'email') = 'ritikchauhan32132@gmail.com'
)
WITH CHECK (
  (auth.jwt() ->> 'email') = 'ritikchauhan32132@gmail.com'
);
