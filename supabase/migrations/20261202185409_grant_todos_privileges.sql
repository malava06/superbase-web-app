-- Let signed-in people use the todos table at all. The row level security
-- policies from the previous migration still decide WHICH rows they can touch.
grant select, insert, update, delete on public.todos to authenticated;
