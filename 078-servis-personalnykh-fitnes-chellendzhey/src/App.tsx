import { Link, Outlet } from 'react-router-dom'
import { APP_NAME, APP_DESCRIPTION } from './lib/env'

export default function App() {
  return (
    <div className="container-app">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <img src="/vite.svg" alt="Logo" className="size-8" />
          <div>
            <h1 className="text-xl font-semibold tracking-tight">{APP_NAME}</h1>
            <p className="text-sm text-slate-500">{APP_DESCRIPTION}</p>
          </div>
        </div>
        <nav className="flex gap-4 text-sm">
          <Link to="/" className="hover:underline">Главная</Link>
          <Link to="/features" className="hover:underline">Возможности</Link>
          <Link to="/pricing" className="hover:underline">Цены</Link>
          <a href="https://react.dev" className="hover:underline" target="_blank" rel="noreferrer">Документация</a>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="mt-12 border-t pt-6 text-xs text-slate-500">
        © {new Date().getFullYear()} {APP_NAME}. Все права защищены.
      </footer>
    </div>
  )
}
