import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { PageMessage } from './components/PageMessage'
import { usePageTitle } from './components/usePageTitle'

function Catalog() {
  usePageTitle('Каталог')
  return <h1>Каталог книг</h1>
}

function NotFound() {
  usePageTitle('Страница не найдена')
  return <PageMessage heading="Страница не найдена" description="Проверьте адрес страницы." to="/" action="В каталог" />
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Catalog />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
