import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Stats from './Stats.tsx'
import DashBord from './components/DashBord.tsx'
import Login from './components/Login.tsx'

const router = createBrowserRouter([
  { path: '/', Component: App },
  { path: '/login', Component: Login },
  { path: '/home', Component: DashBord },
  { path: '/stats', Component: Stats }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
