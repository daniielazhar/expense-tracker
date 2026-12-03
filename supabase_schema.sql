-- Run this in your Supabase project: Dashboard > SQL Editor > New query

-- 1. Create the expenses table
create table expenses (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  amount numeric not null,
  category text not null,
  date date not null,
  created_at timestamp with time zone default now()
);

-- 2. Turn on Row Level Security (RLS).
-- Without this, ANY logged-in user could read/write ANY other user's rows.
alter table expenses enable row level security;

-- 3. Policy: users can only SELECT their own expenses
create policy "Users can view their own expenses"
on expenses for select
using (auth.uid() = user_id);

-- 4. Policy: users can only INSERT rows with their own user_id
create policy "Users can insert their own expenses"
on expenses for insert
with check (auth.uid() = user_id);

-- 5. Policy: users can only UPDATE their own expenses
create policy "Users can update their own expenses"
on expenses for update
using (auth.uid() = user_id);

-- 6. Policy: users can only DELETE their own expenses
create policy "Users can delete their own expenses"
on expenses for delete
using (auth.uid() = user_id);
