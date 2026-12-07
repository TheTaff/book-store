import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { PageMessage } from './components/PageMessage'
import { usePageTitle } from './components/usePageTitle'
import { CartPage } from './pages/CartPage'
import { CatalogPage } from './pages/CatalogPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { OrderPage } from './pages/OrderPage'
import { OrdersPage } from './pages/OrdersPage'
import { ProductPage } from './pages/ProductPage'

function NotFound() {
  usePageTitle('Страница не найдена')
  return <PageMessage heading="Страница не найдена" description="Ошибка 404. Проверьте адрес страницы." to="/" action="В каталог" />
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<CatalogPage />} />
        <Route path="product/:id" element={<ProductPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="order/:id" element={<OrderPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
