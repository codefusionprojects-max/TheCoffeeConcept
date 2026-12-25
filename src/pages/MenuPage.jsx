import { useRef } from "react"
import MenuHeroStage from "@/components/menu/MenuHeroStage"
import MenuSection from "@/components/menu/MenuSection"
import PrintedMenuModal from "@/components/menu/PrintedMenuModal"

export default function MenuPage({
  category,
  search,
  itemCount,
  subtotal,
  cart,
  onCategoryChange,
  onSearchChange,
  onOpenCart,
  onAddToCart,
  onUpdateQuantity,
}) {
  const printedMenuRef = useRef(null)

  return (
    <div className="flex-1 bg-cream">
      <MenuHeroStage
        itemCount={itemCount}
        subtotal={subtotal}
        onOpenCart={onOpenCart}
        onOpenPrintedMenu={() => printedMenuRef.current?.showModal()}
        onSelectCategory={(targetCategory) => {
          onSearchChange("")
          onCategoryChange(targetCategory)
        }}
      />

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
        onOpenPrintedMenu={() => printedMenuRef.current?.showModal()}
        showHeroHeader={false}
      />

      <PrintedMenuModal dialogRef={printedMenuRef} />
    </div>
  )
}
