import { useMemo, useRef, useState } from "react"
import MenuCard from "@/components/menu/MenuCard"
import PrintedMenuModal from "@/components/menu/PrintedMenuModal"
import Icon from "@/components/ui/Icon"
import SectionLabel from "@/components/ui/SectionLabel"
import { SITE_INFO, UI_CLASSES } from "@/constants/cafe"
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu"
import { formatCurrency } from "@/utils/formatters"

const CAFE_FIRST_PRIORITY = ["Cold Coffee", "Tea", "Desserts", "Pizza"]

const ORDERED_CATEGORIES = [
  ...CAFE_FIRST_PRIORITY.filter((name) => MENU_ITEMS.some((item) => item.category === name)),
  ...MENU_CATEGORIES.filter(
    (name) => !CAFE_FIRST_PRIORITY.includes(name) && MENU_ITEMS.some((item) => item.category === name),
  ),
]

const CATEGORY_ICONS = {
  "All items": "grid",
  "Cold Coffee": "iced",
  Tea: "cup",
  Desserts: "cake",
  Pizza: "pizza",
  Sandwiches: "sandwich",
  Burgers: "burger",
  Pasta: "pasta",
  Maggi: "noodles",
  Momos: "food",
  Rolls: "roll",
  Snacks: "sparkle",
  "Street Style": "food",
  "Italian Rice": "soup",
  "Chinese Starters": "noodles",
  "Veg Soups": "soup",
}

function getPriceSummary(items) {
  const priced = items.map((item) => item.price).filter((price) => price !== undefined)
  if (priced.length === 0) return "Café signatures"
  const min = Math.min(...priced)
  const max = Math.max(...priced)
  return min === max ? formatCurrency(min) : `${formatCurrency(min)} – ${formatCurrency(max)}`
}

export default function MenuSection({
  category,
  search,
  itemCount,
  subtotal = 0,
  cart = {},
  onCategoryChange,
  onSearchChange,
  onOpenCart,
  onAddToCart,
  onUpdateQuantity,
  onOpenPrintedMenu,
  showHeroHeader = true,
}) {
  const [budgetOnly, setBudgetOnly] = useState(false)
  const [showAllTabs, setShowAllTabs] = useState(false)
  const searchInputRef = useRef(null)
  const railRef = useRef(null)
  const internalPrintedMenuRef = useRef(null)

  function handleOpenPrintedMenu() {
    if (onOpenPrintedMenu) {
      onOpenPrintedMenu()
    } else {
      internalPrintedMenuRef.current?.showModal()
    }
  }

  const normalizedQuery = search.trim().toLocaleLowerCase()

  const categoryCounts = useMemo(() => {
    const counts = { "All items": MENU_ITEMS.length }
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] ?? 0) + 1
    }
    return counts
  }, [])

  const filterOptions = useMemo(() => ["All items", ...ORDERED_CATEGORIES], [])

  const filteredItems = useMemo(
    () =>
      MENU_ITEMS.filter((item) => {
        const matchesCategory = category === "All items" || item.category === category
        const matchesBudget = !budgetOnly || (item.price !== undefined && item.price <= 200)
        const matchesSearch =
          !normalizedQuery ||
          `${item.name} ${item.category} ${item.description}`.toLocaleLowerCase().includes(normalizedQuery)
        return matchesCategory && matchesBudget && matchesSearch
      }),
    [category, budgetOnly, normalizedQuery],
  )

  const groupedSections = useMemo(() => {
    const categoriesToRender =
      category === "All items"
        ? ORDERED_CATEGORIES
        : ORDERED_CATEGORIES.filter((name) => name === category)

    return categoriesToRender
      .map((catName) => ({
        name: catName,
        items: filteredItems.filter((item) => item.category === catName),
      }))
      .filter((group) => group.items.length > 0)
  }, [category, filteredItems])

  function handleSearchInput(event) {
    const nextValue = event.target.value
    onSearchChange(nextValue)
    if (nextValue.trim() && category !== "All items") {
      onCategoryChange("All items")
    }
  }

  function handleClearSearch() {
    onSearchChange("")
    searchInputRef.current?.focus()
  }

  function handleResetFilters() {
    onSearchChange("")
    onCategoryChange("All items")
    setBudgetOnly(false)
    searchInputRef.current?.focus()
  }

  function scrollRail(direction) {
    railRef.current?.scrollBy({ left: direction * 260, behavior: "smooth" })
  }

  return (
    <section
      id="menu"
      className={`bg-cream ${showHeroHeader ? "border-y border-beige/60 py-14 md:py-20" : "pt-6 pb-16 md:pt-8 md:pb-20"}`}
    >
      {showHeroHeader && (
        <div className={`${UI_CLASSES.container} mb-8 flex flex-wrap items-end justify-between gap-5`}>
          <div>
            <SectionLabel className="text-spice">From our kitchen &amp; counter</SectionLabel>
            <h2 className={`${UI_CLASSES.sectionHeading} mt-4`}>Our Menu</h2>
            <p className="mt-3 max-w-xl text-base text-muted">
              Find a favourite, build your cart, and send it straight to the café.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleOpenPrintedMenu}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-caramel/75 bg-paper px-4 py-2.5 text-sm font-bold text-espresso transition-all hover:border-espresso hover:bg-cream"
            >
              <Icon name="book" size={17} className="text-spice" />
              Printed Menu
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-espresso px-5 py-2.5 text-sm font-bold text-cream transition-all hover:bg-spice"
            >
              <Icon name="bag" size={17} /> View cart ({itemCount})
            </button>
          </div>
        </div>
      )}

      <div
        id="menu-catalog"
        className="border-y border-beige/75 bg-cream/95 py-4 backdrop-blur-md md:sticky md:top-[88px] md:z-20"
      >
        <div className={UI_CLASSES.container}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative min-w-[240px] flex-1 sm:max-w-md">
              <label htmlFor="menu-search" className="sr-only">
                Search all menu items
              </label>
              <Icon name="search" size={18} className="pointer-events-none absolute top-3.5 left-3.5 text-spice" />
              <input
                ref={searchInputRef}
                id="menu-search"
                type="search"
                value={search}
                onChange={handleSearchInput}
                placeholder="Search noodles, cold coffee, burgers, pasta…"
                className="min-h-11 w-full rounded-xl border border-beige bg-paper py-2 pr-10 pl-10 text-sm text-espresso placeholder:text-muted/80 transition-colors focus:border-spice focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="absolute top-1.5 right-1.5 grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-cream hover:text-espresso"
                >
                  <Icon name="close" size={15} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={budgetOnly}
                onClick={() => setBudgetOnly((prev) => !prev)}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition-all active:scale-95 ${
                  budgetOnly
                    ? "border-spice bg-spice text-cream shadow-xs"
                    : "border-beige bg-paper text-espresso hover:border-caramel"
                }`}
              >
                <Icon name="sparkle" size={13} />
                Under ₹200
              </button>

              <button
                type="button"
                aria-expanded={showAllTabs}
                onClick={() => setShowAllTabs((prev) => !prev)}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition-all active:scale-95 ${
                  showAllTabs
                    ? "border-espresso bg-espresso text-cream"
                    : "border-beige bg-paper text-espresso hover:border-caramel"
                }`}
              >
                <Icon name="grid" size={13} />
                {showAllTabs ? "Compact rail" : "All categories"}
              </button>

              {!showHeroHeader && itemCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="hidden min-h-10 items-center gap-2 rounded-xl bg-espresso px-3.5 text-xs font-bold text-cream transition-colors hover:bg-spice sm:inline-flex"
                >
                  <Icon name="bag" size={14} />
                  {itemCount} · {formatCurrency(subtotal)}
                </button>
              )}
            </div>
          </div>

          <div className="relative mt-3 flex items-center gap-2">
            {!showAllTabs && (
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll categories left"
                className="hidden h-9 w-9 shrink-0 place-items-center rounded-lg border border-beige bg-paper text-espresso transition-colors hover:border-caramel hover:bg-cream md:grid"
              >
                <Icon name="chevronLeft" size={16} />
              </button>
            )}

            <div
              ref={railRef}
              role="group"
              aria-label="Menu categories"
              className={
                showAllTabs
                  ? "flex flex-wrap gap-2"
                  : "no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto scroll-smooth py-0.5"
              }
            >
              {filterOptions.map((name) => {
                const isActive = category === name
                const iconName = CATEGORY_ICONS[name] ?? "food"
                const count = categoryCounts[name] ?? 0
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onCategoryChange(name)}
                    className={`group inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition-all duration-200 active:scale-95 ${
                      isActive
                        ? "border-espresso bg-espresso text-cream shadow-sm"
                        : "border-beige/90 bg-paper text-espresso hover:-translate-y-0.5 hover:border-caramel hover:bg-[#fdf8f1]"
                    }`}
                  >
                    <Icon
                      name={iconName}
                      size={15}
                      className={isActive ? "text-beige" : "text-spice transition-transform group-hover:scale-110"}
                    />
                    <span>{name}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                        isActive ? "bg-cream/15 text-cream" : "bg-cream text-muted"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {!showAllTabs && (
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll categories right"
                className="hidden h-9 w-9 shrink-0 place-items-center rounded-lg border border-beige bg-paper text-espresso transition-colors hover:border-caramel hover:bg-cream md:grid"
              >
                <Icon name="chevronRight" size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={`${UI_CLASSES.container} mt-8`}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-muted">
          <span aria-live="polite">
            Showing {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
            {category !== "All items" ? ` in ${category}` : ""}
            {budgetOnly ? " under ₹200" : ""}
            {normalizedQuery ? ` matching “${search.trim()}”` : ""}
          </span>

          {(category !== "All items" || budgetOnly || normalizedQuery) && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-spice underline underline-offset-4 hover:text-espresso"
            >
              <Icon name="refresh" size={12} />
              Reset filters
            </button>
          )}
        </div>

        {groupedSections.length > 0 ? (
          <div key={`${category}-${budgetOnly}-${normalizedQuery}`} className="space-y-12">
            {groupedSections.map((group) => (
              <section key={group.name} aria-labelledby={`cat-${group.name}`}>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-beige pb-3.5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-beige bg-paper text-spice shadow-2xs">
                      <Icon name={CATEGORY_ICONS[group.name] ?? "food"} size={19} />
                    </span>
                    <div>
                      <h3 id={`cat-${group.name}`} className="font-display text-2xl font-semibold sm:text-3xl">
                        {group.name}
                      </h3>
                      <p className="text-xs font-semibold text-muted">
                        {group.items.length} {group.items.length === 1 ? "item" : "items"} · {getPriceSummary(group.items)}
                      </p>
                    </div>
                  </div>

                  {category !== "All items" && (
                    <button
                      type="button"
                      onClick={() => onCategoryChange("All items")}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-beige bg-paper px-3 text-xs font-bold text-spice transition-colors hover:border-caramel hover:bg-[#fdf8f1]"
                    >
                      <Icon name="chevronLeft" size={14} />
                      All categories
                    </button>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((item, idx) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      index={idx}
                      cartQuantity={cart[item.id] ?? 0}
                      onAddToCart={onAddToCart}
                      onUpdateQuantity={onUpdateQuantity}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-caramel/60 bg-paper/75 px-6 py-14 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-spice">
              <Icon name="search" size={22} />
            </span>
            <h3 className="mt-4 font-display text-2xl font-semibold text-espresso">No dishes found</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              Nothing matched your current search or filter. Clear the filters to explore all {MENU_ITEMS.length} café
              favourites.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-espresso px-5 text-sm font-bold text-cream transition-colors hover:bg-spice"
            >
              <Icon name="refresh" size={15} />
              Show all menu items
            </button>
          </div>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-beige/80 bg-paper/70 px-5 py-4 text-sm text-muted">
          <p className="leading-relaxed">{SITE_INFO.taxNotice}</p>
          <button
            type="button"
            onClick={handleOpenPrintedMenu}
            className="inline-flex items-center gap-1.5 font-bold text-spice underline underline-offset-4 hover:text-espresso"
          >
            Inspect printed menu <Icon name="up" size={14} />
          </button>
        </div>
      </div>

      {!onOpenPrintedMenu && <PrintedMenuModal dialogRef={internalPrintedMenuRef} />}
    </section>
  )
}
