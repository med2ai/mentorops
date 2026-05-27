-- Lightweight seed examples. Replace the consultant_id values after creating a Supabase Auth user.
insert into public.users (id, full_name, locale, timezone)
values ('00000000-0000-0000-0000-000000000001', 'Academic Consultant', 'en', 'Asia/Tehran')
on conflict (id) do nothing;

insert into public.students (consultant_id, full_name, grade, major, status, phone, parent_phone, enrollment_date, progress_score, attendance_percentage)
values
('00000000-0000-0000-0000-000000000001', 'Aria Rahimi', '12', 'Mathematics', 'active', '+98 912 240 1190', '+98 912 880 3311', '2025-09-12', 86, 94),
('00000000-0000-0000-0000-000000000001', 'Nika Hosseini', '11', 'Experimental Sciences', 'watch', '+98 913 300 7002', null, '2025-10-05', 62, 76),
('00000000-0000-0000-0000-000000000001', 'Parsa Karimi', '10', 'Humanities', 'active', '+98 921 771 5021', null, '2026-01-15', 74, 88),
('00000000-0000-0000-0000-000000000001', 'هستی محمدی', '12', 'علوم تجربی', 'active', '+98 935 410 2210', '+98 911 222 4567', '2025-08-22', 82, 91);

insert into public.tags (consultant_id, name, color)
values
('00000000-0000-0000-0000-000000000001', 'Konkur', '#0f766e'),
('00000000-0000-0000-0000-000000000001', 'Follow-up', '#d97706'),
('00000000-0000-0000-0000-000000000001', 'Low progress', '#dc2626')
on conflict (consultant_id, name) do nothing;
