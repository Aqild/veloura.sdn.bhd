import { Routes, Route, useLocation, Navigate, Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import { Login, Register } from './pages/Auth'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import Account from './pages/Account'
import AdminLogin from './pages/admin/AdminLogin'
import AdminLayout from './pages/admin/AdminLayout'
import AdminProducts from './pages/admin/AdminProducts'
import AdminOrders from './pages/admin/AdminOrders'
import AdminCustomers from './pages/admin/AdminCustomers'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminSubscribers from './pages/admin/AdminSubscribers'
import AdminInbox from './pages/admin/AdminInbox'
import AdminTeam from './pages/admin/AdminTeam'
import About from './pages/About'
import Team from './pages/Team'
import Faq from './pages/Faq'
import Contact from './pages/Contact'
import Returns from './pages/Returns'
import Feedback from './pages/Feedback'
import Partners from './pages/Partners'
import Security from './pages/Security'
import TrackOrder from './pages/TrackOrder'

function Shell() {
  return (<><Header /><main><Outlet /></main><Footer /></>)
}

export default function App() {
  const { pathname, search } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname, search])
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:slug" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:id" element={<OrderConfirmation />} />
        <Route path="/account" element={<Account />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/security" element={<Security />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="*" element={<p className="py-32 text-center">Page not found.</p>} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="subscribers" element={<AdminSubscribers />} />
        <Route path="inbox" element={<AdminInbox />} />
        <Route path="team" element={<AdminTeam />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>
    </Routes>
  )
}
