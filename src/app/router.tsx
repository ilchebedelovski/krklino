import { createBrowserRouter } from 'react-router-dom'

import { FoundationRoute } from './routes/FoundationRoute'
import { TopicIndexRoute } from './routes/TopicIndexRoute'
import { TopicDetailRoute } from './routes/TopicDetailRoute'
import { ArticleDetailRoute } from './routes/ArticleDetailRoute'
import { SearchRoute } from './routes/SearchRoute'
import { RootLayout } from './layouts/RootLayout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <FoundationRoute /> },
      { path: 'temi', element: <TopicIndexRoute /> },
      { path: 'temi/:slug', element: <TopicDetailRoute /> },
      { path: 'novosti/:slug', element: <ArticleDetailRoute /> },
      { path: 'prebaruvanje', element: <SearchRoute /> },
    ],
  },
])