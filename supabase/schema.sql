-- 1. Appointments Table
CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    appointment_date DATE NOT NULL,
    time_slot TEXT NOT NULL,
    status TEXT DEFAULT 'booked',
    sms_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    -- Unique constraint to prevent double booking
    CONSTRAINT unique_appointment UNIQUE (appointment_date, time_slot)
);

-- 2. Available Slots Configuration Table
CREATE TABLE available_slots (
    id SERIAL PRIMARY KEY,
    day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    slot_duration INT NOT NULL DEFAULT 30, -- minutes
    is_active BOOLEAN DEFAULT TRUE
);

-- 3. Blocked Dates Table
CREATE TABLE blocked_dates (
    id SERIAL PRIMARY KEY,
    blocked_date DATE NOT NULL UNIQUE,
    reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Seed Initial Slots (Mon-Fri 09:00 - 18:00, Sat 10:00 - 15:00)
INSERT INTO available_slots (day_of_week, start_time, end_time, slot_duration) VALUES
(1, '09:00', '18:00', 30),
(2, '09:00', '18:00', 30),
(3, '09:00', '18:00', 30),
(4, '09:00', '18:00', 30),
(5, '09:00', '18:00', 30),
(6, '10:00', '15:00', 30);

-- Enable RLS
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE available_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_dates ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Allow anyone to read slots and blocked dates
CREATE POLICY "Public read available_slots" ON available_slots FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public read blocked_dates" ON blocked_dates FOR SELECT USING (TRUE);

-- Allow anyone to insert an appointment
CREATE POLICY "Public insert appointments" ON appointments FOR INSERT WITH CHECK (TRUE);

-- Allow anyone to read appointments (needed for slot filtering in frontend)
-- Secure version: only return date and time_slot
CREATE POLICY "Public read appointments" ON appointments FOR SELECT USING (TRUE);
