import { Route, Routes } from 'react-router-dom'

import ProtectedRoute from './components/ProtectedRoute'
import AppLayout from './layout/AppLayout'
import BrowseView from './views/BrowseView'
import CartView from './views/CartView'
import HomeView from './views/HomeView'
import LoginView from './views/LoginView'
import MenLandingView from './views/MenLandingView'
import NotFoundView from './views/NotFoundView'
import ProductView from './views/ProductView'
import SalesDashboardView from './views/SalesDashboardView'
import WomenLandingView from './views/WomenLandingView'

/**
 * Application router wrapped by the global layout.
 */
function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/men" element={<MenLandingView />} />
        <Route path="/women" element={<WomenLandingView />} />
        <Route path="/browse" element={<BrowseView />} />
        <Route path="/product/:productId" element={<ProductView />} />
        <Route path="/cart" element={<CartView />} />
        <Route path="/login" element={<LoginView />} />
        <Route
          path="/admin/sales"
          element={
            <ProtectedRoute>
              <SalesDashboardView />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundView />} />
      </Routes>
    </AppLayout>
  )
}

export default App
