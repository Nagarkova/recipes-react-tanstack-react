// Authentication guards for route protection
// Example: Check if user is authenticated before accessing protected routes

export interface AuthState {
  isAuthenticated: boolean
  user: {
    id: string
    email: string
  } | null
}

// Mock auth state - Replace with actual auth context/store
let authState: AuthState = {
  isAuthenticated: false,
  user: null,
}

export function getAuthState(): AuthState {
  return authState
}

export function setAuthState(state: AuthState) {
  authState = state
}

export function isAuthenticated(): boolean {
  return authState.isAuthenticated
}

export function requireAuth(): boolean {
  if (!isAuthenticated()) {
    // Redirect to login if not authenticated
    // This would typically be handled by route guards in TanStack Router
    return false
  }
  return true
}
