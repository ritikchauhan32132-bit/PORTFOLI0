-- Supabase Schema for Ritik Kumar's Full-Stack Portfolio

-- 1. Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security for Contact Messages
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow anyone (public/anonymous) to submit a contact message
CREATE POLICY "Allow public insert into contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Allow authenticated admin users to read and manage messages
CREATE POLICY "Allow authenticated read contact_messages"
ON contact_messages FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Allow authenticated update contact_messages"
ON contact_messages FOR UPDATE
TO authenticated
USING (true);

CREATE POLICY "Allow authenticated delete contact_messages"
ON contact_messages FOR DELETE
TO authenticated
USING (true);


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

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Allow public to read projects
CREATE POLICY "Allow public read projects"
ON projects FOR SELECT
TO anon, authenticated
USING (true);

-- Allow admin to insert/update/delete projects
CREATE POLICY "Allow authenticated manage projects"
ON projects FOR ALL
TO authenticated
USING (true);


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

ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

-- Allow public to read certificates
CREATE POLICY "Allow public read certificates"
ON certificates FOR SELECT
TO anon, authenticated
USING (true);

-- Allow admin to insert/update/delete certificates
CREATE POLICY "Allow authenticated manage certificates"
ON certificates FOR ALL
TO authenticated
USING (true);
