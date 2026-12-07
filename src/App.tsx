import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { PageMessage } from './components/PageMessage'
import { usePageTitle } from './components/usePageTitle'

import { CatalogPage } from './pages/CatalogPage'
import { ProductPage } from './pages/ProductPage'

function NotFound() {
  usePageTitle('Страница не найдена')
  return <PageMessage heading="Страница не найдена" description="Проверьте адрес страницы." to="/" action="В каталог" />
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<CatalogPage />} />
        <Route path="product/:id" element={<ProductPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
