-- Seed initial events
INSERT INTO public.events (title, description, event_date, event_time, location, organizer, capacity, banner_url)
VALUES 
('Global Tech Summit 2024', 'Join industry leaders for a two-day conference on AI, Cloud, and Future Tech.', '2024-11-15', '09:00 AM - 05:00 PM', 'San Francisco Convention Center', 'TechGlobal', 500, 'https://images.unsplash.com/photo-1540575861501-7ad05823c24b?auto=format&fit=crop&q=80&w=2070'),
('React Patterns Masterclass', 'Deep dive into advanced React patterns, performance optimization, and custom hooks.', '2024-10-10', '10:00 AM - 02:00 PM', 'Virtual - Zoom', 'Vercel Mastery', 100, 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=2070'),
('UX/UI Design Workshop', 'Learn the fundamentals of modern design systems and user-centric interfaces.', '2024-09-05', '01:00 PM - 04:00 PM', 'Austin Design Hub', 'CreativeMind', 50, 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=2070'),
('Entrepreneurship 101', 'Everything you need to know about starting your own tech venture from scratch.', '2024-12-01', '11:00 AM - 01:00 PM', 'New York Startup Center', 'VentureCapitalists', 30, 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2070');

-- Example admin profile (you must still create the user in Auth first)
-- INSERT INTO public.profiles (id, full_name, role)
-- VALUES ('USER_UUID_HERE', 'System Administrator', 'admin');
