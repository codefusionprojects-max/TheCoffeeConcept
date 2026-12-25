import AboutSection from "@/components/sections/AboutSection"
import BestSellersSection from "@/components/sections/BestSellersSection"
import GallerySection from "@/components/sections/GallerySection"
import HeroSection from "@/components/sections/HeroSection"
import HighlightsStrip from "@/components/sections/HighlightsStrip"
import VisitContactSection from "@/components/sections/VisitContactSection"
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection"

export default function HomePage({
  onBestSellerSelect,
  onOpenCart,
}) {
  return (
    <>
      <HeroSection onOpenCart={onOpenCart} />
      <HighlightsStrip />
      <AboutSection />
      <BestSellersSection onSelectCategory={onBestSellerSelect} />
      <GallerySection />
      <WhyChooseUsSection />
      <VisitContactSection />
    </>
  )
}
