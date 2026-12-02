// Where the todos are kept: the todos table in the Supabase database.
//
// The database fills in user_id for us (the person who is signed in), and
// its rules only ever hand back that person's own todos.

import { supabase } from './supabase.js'

export async function listTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}

export async function addTodo(title) {
  const { data, error } = await supabase
    .from('todos')
    .insert({ title })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateTodo(id, changes) {
  const { data, error } = await supabase
    .from('todos')
    .update(changes)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteTodo(id) {
  const { error } = await supabase.from('todos').delete().eq('id', id)
  if (error) throw error
}
