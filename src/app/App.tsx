import { RouterProvider } from 'react-router-dom'

import { router } from './router'
import { ErrorBoundaryProvider } from './providers/ErrorBoundaryProvider'

function App() {
  return (
    <ErrorBoundaryProvider>
      <RouterProvider router={router} />
    </ErrorBoundaryProvider>
  )
}

export default App