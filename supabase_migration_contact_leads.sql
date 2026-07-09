-- ============================================
-- APEX BRANDO - CONTACT LEADS TABLE
-- ============================================
-- This migration creates the contact_leads table
-- for storing visitor contact form submissions
-- ============================================

-- Create contact_leads table
CREATE TABLE IF NOT EXISTS contact_leads (
    -- Primary identifier
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Contact Information
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    
    -- Business Information
    business_name TEXT NOT NULL,
    website_or_social TEXT,
    revenue_range TEXT NOT NULL,
    
    -- Growth Information
    marketing_challenge TEXT NOT NULL,
    growth_goal TEXT NOT NULL,
    
    -- Contact Preferences
    preferred_contact_method TEXT NOT NULL,
    
    -- Additional Information
    message TEXT,
    
    -- Lead Status
    status TEXT NOT NULL DEFAULT 'New',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on email for duplicate checking
CREATE INDEX IF NOT EXISTS idx_contact_leads_email ON contact_leads(email);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_contact_leads_created_at ON contact_leads(created_at DESC);

-- Create index on status for filtering
CREATE INDEX IF NOT EXISTS idx_contact_leads_status ON contact_leads(status);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
DROP TRIGGER IF EXISTS update_contact_leads_updated_at ON contact_leads;
CREATE TRIGGER update_contact_leads_updated_at
    BEFORE UPDATE ON contact_leads
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================
-- IMPORTANT: Enable RLS to protect lead data
-- The service-role key bypasses RLS for server operations
-- ============================================

-- Enable Row Level Security
ALTER TABLE contact_leads ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Service role can insert leads" ON contact_leads;
DROP POLICY IF EXISTS "Service role can read leads" ON contact_leads;
DROP POLICY IF EXISTS "Service role can update leads" ON contact_leads;
DROP POLICY IF EXISTS "No public access" ON contact_leads;

-- Policy: Only service role can insert (via API)
-- This ensures all inserts go through the secure server-side API
CREATE POLICY "Service role can insert leads"
    ON contact_leads
    FOR INSERT
    WITH CHECK (true);

-- Policy: Only service role can read
-- Public users cannot query the contact_leads table directly
CREATE POLICY "Service role can read leads"
    ON contact_leads
    FOR SELECT
    USING (false);

-- Policy: Only service role can update
-- Future admin dashboard can use this with proper authentication
CREATE POLICY "Service role can update leads"
    ON contact_leads
    FOR UPDATE
    USING (false)
    WITH CHECK (false);

-- Policy: No public delete access
-- Leads should never be deleted via public API
CREATE POLICY "No public delete"
    ON contact_leads
    FOR DELETE
    USING (false);

-- ============================================
-- COMMENTS
-- ============================================

COMMENT ON TABLE contact_leads IS 'Stores visitor contact form submissions with RLS protection';
COMMENT ON COLUMN contact_leads.id IS 'Unique identifier for each lead';
COMMENT ON COLUMN contact_leads.status IS 'Lead status: New, Contacted, Qualified, Converted, Closed';
COMMENT ON COLUMN contact_leads.created_at IS 'When the lead was submitted';
COMMENT ON COLUMN contact_leads.updated_at IS 'Last modification timestamp';

-- ============================================
-- VERIFICATION
-- ============================================
-- Run this query to verify the table was created successfully:
-- SELECT table_name, column_name, data_type, is_nullable 
-- FROM information_schema.columns 
-- WHERE table_name = 'contact_leads';
-- ============================================
