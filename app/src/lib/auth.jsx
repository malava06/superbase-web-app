/* eslint-disable react/only-export-components -- this file keeps the user hook next to its provider */
// Signing in and out, with real accounts from Supabase.

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// Holds the signed-in person for the whole app.
//   undefined  we are still checking (the page waits a moment)
//   null       nobody is signed in
//   { email }  the person who is signed in
const UserContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    // Ask once whether someone is already signed in (it is remembered).
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    // And keep up when they sign in or out.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => data.subscription.unsubscribe()
  }, [])

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return data.user
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data.user
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Turns Supabase's technical error into a short sentence the student can act on.
export function friendlyAuthError(error) {
  const message = error?.message ?? ''

  if (/invalid login credentials/i.test(message)) {
    return "That email and password don't match. Check them and try again."
  }
  if (/user already registered|already been registered/i.test(message)) {
    return 'That email already has an account. Try signing in instead.'
  }
  if (/password should be at least/i.test(message)) {
    return 'That password is too short. Use at least 6 characters.'
  }
  if (/email not confirmed/i.test(message)) {
    return 'Your account still needs an email confirmation. Ask your teacher to turn that off in Supabase.'
  }
  if (/rate limit|too many|email sending/i.test(message)) {
    return 'Too many emails were sent just now. Wait a minute and try again, or turn off email confirmation in Supabase.'
  }
  if (/invalid email/i.test(message)) {
    return 'That email address doesn\'t look right. Check it and try again.'
  }
  return 'Something went wrong. Please try again.'
}
