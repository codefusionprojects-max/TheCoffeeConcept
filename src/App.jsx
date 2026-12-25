import { useEffect, useRef, useState } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import CartDrawer from "@/components/cart/CartDrawer"
import FloatingCartButton from "@/components/cart/FloatingCartButton"
import Footer from "@/components/layout/Footer"
import Header from "@/components/layout/Header"
import useCart from "@/hooks/useCart"
import AboutPage from "@/pages/AboutPage"
import ContactPage from "@/pages/ContactPage"
import GalleryPage from "@/pages/GalleryPage"
import HomePage from "@/pages/HomePage"
import MenuPage from "@/pages/MenuPage"

const PAGE_TITLES = {
  "/": "The Coffee Concept | Café in Viman Nagar, Pune",
  "/about": "About Us | The Coffee Concept",
  "/menu": "Our Menu | The Coffee Concept",
  "/gallery": "Gallery | The Coffee Concept",
  "/contact": "Visit & Contact | The Coffee Concept",
}

export default function App() {
  const [category, setCategory] = useState("All items")
  const [search, setSearch] = useState("")
  const drawerRef = useRef(null)
  const { pathname } = useLocation()

  const { cart, lines, itemCount, subtotal, announcement, addItem, updateQuantity, clearCart } = useCart()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
    document.title = PAGE_TITLES[pathname] ?? PAGE_TITLES["/"]
  }, [pathname])

  function openCart() {
    drawerRef.current?.showModal()
  }

  function handleBestSellerSelect(targetCategory) {
    setSearch("")
    setCategory(targetCategory)
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:bg-cream focus:p-3"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" className="flex flex-1 flex-col">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                category={category}
                search={search}
                itemCount={itemCount}
                subtotal={subtotal}
                cart={cart}
                onCategoryChange={setCategory}
                onSearchChange={setSearch}
                onBestSellerSelect={handleBestSellerSelect}
                onOpenCart={openCart}
                onAddToCart={addItem}
                onUpdateQuantity={updateQuantity}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/menu"
            element={
              <MenuPage
                category={category}
                search={search}
                itemCount={itemCount}
                subtotal={subtotal}
                cart={cart}
                onCategoryChange={setCategory}
                onSearchChange={setSearch}
                onOpenCart={openCart}
                onAddToCart={addItem}
                onUpdateQuantity={updateQuantity}
              />
            }
          />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <FloatingCartButton itemCount={itemCount} subtotal={subtotal} onOpenCart={openCart} />

      <p role="status" className="sr-only">
        {announcement}
      </p>

      <CartDrawer
        dialogRef={drawerRef}
        lines={lines}
        subtotal={subtotal}
        onUpdateQuantity={updateQuantity}
        onClearCart={clearCart}
      />
    </div>
  )
}
