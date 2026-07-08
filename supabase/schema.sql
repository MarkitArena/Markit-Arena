-- MARKIT ARENA — Phase 2 starter schema
-- Run this in Supabase: Project -> SQL Editor -> paste -> Run.
-- This does NOT store fantasy squads/transfers — only display data
-- (standings, predictions, quiz results, points, achievements, clubs).

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  team_name text,
  fpl_team_id text,          -- official FPL team ID, for display-only lookups
  division text default 'Division 2',
  arena_points integer default 0,
  tier text default 'Bronze',
  created_at timestamptz default now()
);

create table if not exists division_standings (
  id bigint generated always as identity primary key,
  division text not null,               -- 'Division 1' | 'Division 2'
  profile_id uuid references profiles(id),
  manager_name text not null,
  team_name text not null,
  rank integer not null,
  previous_rank integer not null,
  gw_points integer not null,
  total_points integer not null,
  gameweek integer not null
);

create table if not exists fixtures (
  id bigint generated always as identity primary key,
  gameweek integer not null,
  home_team text not null,
  away_team text not null,
  kickoff timestamptz not null
);

create table if not exists predictions (
  id bigint generated always as identity primary key,
  profile_id uuid references profiles(id),
  fixture_id bigint references fixtures(id),
  predicted_home_score integer not null,
  predicted_away_score integer not null,
  points_awarded integer default 0,
  created_at timestamptz default now()
);

create table if not exists quiz_categories (
  id bigint generated always as identity primary key,
  name text not null,
  difficulty text not null,
  question_count integer not null
);

create table if not exists quiz_scores (
  id bigint generated always as identity primary key,
  profile_id uuid references profiles(id),
  category_id bigint references quiz_categories(id),
  score integer not null,
  created_at timestamptz default now()
);

create table if not exists achievements (
  id bigint generated always as identity primary key,
  name text not null,
  description text not null
);

create table if not exists profile_achievements (
  profile_id uuid references profiles(id),
  achievement_id bigint references achievements(id),
  unlocked_at timestamptz default now(),
  primary key (profile_id, achievement_id)
);

create table if not exists fan_clubs (
  id bigint generated always as identity primary key,
  name text not null,
  club text not null
);

create table if not exists fan_club_members (
  fan_club_id bigint references fan_clubs(id),
  profile_id uuid references profiles(id),
  joined_at timestamptz default now(),
  primary key (fan_club_id, profile_id)
);

create table if not exists notifications (
  id bigint generated always as identity primary key,
  profile_id uuid references profiles(id),
  text text not null,
  read boolean default false,
  created_at timestamptz default now()
);

-- Row Level Security — enable and restrict once auth is wired up.
alter table profiles enable row level security;
create policy "Profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can update their own profile" on profiles for update using (auth.uid() = id);
