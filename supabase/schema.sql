create extension if not exists "uuid-ossp";

create type student_status as enum ('active', 'watch', 'paused', 'graduated');
create type session_status as enum ('scheduled', 'present', 'absent', 'canceled_consultant', 'canceled_student', 'rescheduled');
create type session_priority as enum ('low', 'normal', 'high');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  locale text default 'en',
  timezone text default 'Asia/Tehran',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.students (
  id uuid primary key default uuid_generate_v4(),
  consultant_id uuid not null references public.users(id) on delete cascade,
  full_name text not null,
  avatar_url text,
  grade text,
  major text,
  status student_status not null default 'active',
  phone text,
  parent_phone text,
  enrollment_date date not null default current_date,
  progress_score numeric(5,2) not null default 0,
  attendance_percentage numeric(5,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.sessions (
  id uuid primary key default uuid_generate_v4(),
  consultant_id uuid not null references public.users(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  session_type text not null,
  status session_status not null default 'scheduled',
  priority session_priority not null default 'normal',
  color_label text default '#0f766e',
  meeting_link text,
  notes text,
  cancellation_reason text,
  recurring_rule text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint sessions_time_order check (ends_at > starts_at)
);

create table public.attendance (
  id uuid primary key default uuid_generate_v4(),
  session_id uuid not null references public.sessions(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  status session_status not null,
  marked_at timestamptz not null default now(),
  marked_by uuid references public.users(id),
  reason text,
  created_at timestamptz not null default now()
);

create table public.study_plans (
  id uuid primary key default uuid_generate_v4(),
  consultant_id uuid not null references public.users(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  title text not null,
  week_start date not null,
  week_end date not null,
  completion_percentage numeric(5,2) not null default 0,
  exam_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.tasks (
  id uuid primary key default uuid_generate_v4(),
  study_plan_id uuid not null references public.study_plans(id) on delete cascade,
  subject text not null,
  title text not null,
  target_date date,
  priority session_priority not null default 'normal',
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.notes (
  id uuid primary key default uuid_generate_v4(),
  consultant_id uuid not null references public.users(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  category text not null,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.attachments (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid not null references public.students(id) on delete cascade,
  uploaded_by uuid references public.users(id),
  file_name text not null,
  file_url text not null,
  mime_type text,
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  title text not null,
  body text,
  priority session_priority not null default 'normal',
  read_at timestamptz,
  due_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.tags (
  id uuid primary key default uuid_generate_v4(),
  consultant_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  color text default '#0f766e',
  created_at timestamptz not null default now(),
  unique (consultant_id, name)
);

create table public.student_tags (
  student_id uuid not null references public.students(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (student_id, tag_id)
);

create index students_consultant_status_idx on public.students (consultant_id, status) where deleted_at is null;
create index sessions_consultant_starts_idx on public.sessions (consultant_id, starts_at) where deleted_at is null;
create index sessions_student_starts_idx on public.sessions (student_id, starts_at) where deleted_at is null;
create index notes_student_created_idx on public.notes (student_id, created_at desc) where deleted_at is null;
create index notifications_user_due_idx on public.notifications (user_id, due_at, read_at);
create index tasks_plan_target_idx on public.tasks (study_plan_id, target_date);
