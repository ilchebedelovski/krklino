import { createBrowserRouter } from 'react-router-dom'

import { FoundationRoute } from './routes/FoundationRoute'
import { RootLayout } from './layouts/RootLayout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [{ index: true, element: <FoundationRoute /> }],
  },
])