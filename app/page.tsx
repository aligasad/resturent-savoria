import { Hero } from "@/components/hero"
import { Navigation } from "@/components/navigation"
import { MenuSection } from "@/components/menu-section"
import { ReservationsSection } from "@/components/reservations-section"
import { GallerySection } from "@/components/gallery-section"
import { ReviewsSection } from "@/components/reviews-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { CartSidebar } from "@/components/cart-sidebar"
import { CartProvider } from "@/lib/cart-context"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"


export default function HomePage() {
  return (
    <CartProvider>
      <main className="min-h-screen">
        <Navigation />
        <Hero />
        <MenuSection />
        <ReservationsSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
        <CartSidebar />
      </main>
      <Footer />

      {/* Toast container (only once in app) */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </CartProvider>
  )
}
