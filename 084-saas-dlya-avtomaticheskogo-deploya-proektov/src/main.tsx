import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

const Home = () => (
  <section className="space-y-6">
    <h2 className="text-2xl font-semibold">Быстрый старт</h2>
    <p className="text-slate-600">Это базовый шаблон SaaS с React + Vite + Tailwind + Router.</p>
  </section>
)

const Features = () => (
  <section className="space-y-6">
    <h2 className="text-2xl font-semibold">Возможности</h2>
    <ul className="list-disc pl-5 text-slate-600 space-y-1">
      <li>Маршрутизация и базовая навигация</li>
      <li>Tailwind CSS</li>
      <li>Готовность к деплою</li>
    </ul>
  </section>
)

const Pricing = () => (
  <section className="space-y-6">
    <h2 className="text-2xl font-semibold">Цены</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
        { name: 'Free', price: '0$', features: ['1 проект', 'Базовые функции'] },
        { name: 'Pro', price: '19$', features: ['До 10 проектов', 'Расширенные функции'] },
        { name: 'Business', price: '49$', features: ['Неограниченно', 'Командный доступ'] },
      ].map((plan) => (
        <div key={plan.name} className="rounded-lg border p-5">
          <div className="text-lg font-medium">{plan.name}</div>
          <div className="text-3xl font-semibold my-2">{plan.price}/мес</div>
          <ul className="text-sm text-slate-600 list-disc pl-5">
            {plan.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <button className="mt-4 rounded-md bg-slate-900 text-white px-4 py-2 text-sm">Выбрать</button>
        </div>
      ))}
    </div>
  </section>
)

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'features', element: <Features /> },
      { path: 'pricing', element: <Pricing /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
