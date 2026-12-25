import AboutSection from "@/components/sections/AboutSection"
import BestSellersSection from "@/components/sections/BestSellersSection"
import GallerySection from "@/components/sections/GallerySection"
import HeroSection from "@/components/sections/HeroSection"
import HighlightsStrip from "@/components/sections/HighlightsStrip"
import VisitContactSection from "@/components/sections/VisitContactSection"
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection"
import MenuSection from "@/components/menu/MenuSection"

export default function HomePage({
  category,
  search,
  itemCount,
  subtotal,
  cart,
  onCategoryChange,
  onSearchChange,
  onBestSellerSelect,
  onOpenCart,
  onAddToCart,
  onUpdateQuantity,
}) {
  return (
    <>
      <HeroSection onOpenCart={onOpenCart} />
      <HighlightsStrip />
      <AboutSection />
      <BestSellersSection onSelectCategory={onBestSellerSelect} />
      <MenuSection
        category={category}
        search={search}
        itemCount={itemCount}
        subtotal={subtotal}
        cart={cart}
        onCategoryChange={onCategoryChange}
        onSearchChange={onSearchChange}
        onOpenCart={onOpenCart}
        onAddToCart={onAddToCart}
        onUpdateQuantity={onUpdateQuantity}
      />
      <GallerySection />
      <WhyChooseUsSection />
      <VisitContactSection />
    </>
  )
}
