import { Outlet, createRootRoute } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { apiInstance } from '../api/apiInstance'
import { Navigation } from '../components/Navigation'
import '../app.css'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

// Connect QueryClient to apiInstance for programmatic queries
apiInstance.setQueryClient(queryClient)

function RootComponent() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Outlet />
      </div>
      <TanStackRouterDevtools />
    </QueryClientProvider>
  )
}

export const Root = createRootRoute({
  component: RootComponent,
})
