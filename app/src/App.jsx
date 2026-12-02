import { Navigate, Routes, Route } from 'react-router-dom'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import { useUser } from './lib/auth.jsx'

// One page per address:
//   /          the todo list (only for signed-in people)
//   /signin    sign in
//   /signup    create an account

// Wait while we check who is signed in, then only let signed-in people in.
function RequireUser({ children }) {
  const user = useUser()
  if (user === undefined) return null
  if (!user) return <Navigate to="/signin" replace />
  return children
}

// Signed-in people don't need the sign-in pages.
function OnlySignedOut({ children }) {
  const user = useUser()
  if (user === undefined) return null
  if (user) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RequireUser>
            <TodosPage />
          </RequireUser>
        }
      />
      <Route
        path="/signin"
        element={
          <OnlySignedOut>
            <SignInPage />
          </OnlySignedOut>
        }
      />
      <Route
        path="/signup"
        element={
          <OnlySignedOut>
            <SignUpPage />
          </OnlySignedOut>
        }
      />
    </Routes>
  )
}
