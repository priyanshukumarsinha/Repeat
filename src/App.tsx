import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import { BlogPage } from './components/BlogPost/pages/BlogPage'
import { HomePage } from './components/BlogPost/pages/HomePage'
import { ErrorPage } from './components/BlogPost/pages/ErrorPage'
import { UserProfile } from './components/BlogPost/pages/UserProfile'
import { Legal } from './components/Account/Legal'
import { NeedsAccount, SignInPage } from './components/Account/NeedsAccount'
import { Settings } from './components/Account/Settings'
import { AskPage } from './components/Posts/AskPage'
import { MyPosts } from './components/Posts/MyPosts'
import { PostPage } from './components/Posts/PostPage'
import { EditPage, WritePage } from './components/Posts/WritePage'
import { PostsPage } from './components/Posts/PostsPage'
import { WriterPage } from './components/Posts/WriterPage'

const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/:articleId", element: <BlogPage />, errorElement: <ErrorPage what="article" /> },
  // the same path as on dev.to, so a link works after changing only the site name
  { path: "/:username/:slug", element: <BlogPage />, errorElement: <ErrorPage what="article" /> },
  { path: "/u/:username", element: <UserProfile />, errorElement: <ErrorPage what="author" /> },

  // posts written on Repeat
  { path: "/posts", element: <PostsPage /> },
  { path: "/p/:id", element: <PostPage />, errorElement: <ErrorPage what="post" from="Repeat" /> },
  { path: "/p/:id/edit", element: <NeedsAccount><EditPage /></NeedsAccount>, errorElement: <ErrorPage what="post" from="Repeat" /> },
  { path: "/w/:username", element: <WriterPage />, errorElement: <ErrorPage what="writer" from="Repeat" /> },
  { path: "/ask", element: <NeedsAccount><AskPage /></NeedsAccount> },
  { path: "/write", element: <NeedsAccount><WritePage /></NeedsAccount> },
  { path: "/me", element: <NeedsAccount><MyPosts /></NeedsAccount> },
  { path: "/settings", element: <NeedsAccount><Settings /></NeedsAccount> },
  { path: "/signin", element: <SignInPage /> },
  { path: "/privacy", element: <Legal page="privacy" /> },
  { path: "/terms", element: <Legal page="terms" /> },
])

const App = () => <RouterProvider router={router} />

export default App
