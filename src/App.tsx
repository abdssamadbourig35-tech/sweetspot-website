import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Instagram,
  MapPin,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import {
  HIGHLIGHTS,
  INSTAGRAM_TILES,
  LOCATIONS,
  MENU,
  MENU_CATEGORIES,
  SWEETSPOT_MEDIA,
  type HighlightStory,
  type MenuItem,
} from './data/menu';
import { Navbar } from './components/Navbar';
import { SweetSpotLogo } from './components/SweetSpotLogo';
import { LazyImage } from './components/LazyImage';
import { RevealSection } from './components/RevealSection';
import { StoryModal } from './components/StoryModal';
import { CartDrawer, type CartEntry } from './components/CartDrawer';

const CART_STORAGE_KEY = 'sweetspot_casablanca_cart_v1';

interface RippleWave {
  id: number;
  x: number;
  y: number;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [activeStory, setActiveStory] = useState<HighlightStory | null>(null);
  const [ripples, setRipples] = useState<RippleWave[]>([]);
  const [addedToast, setAddedToast] = useState<string | null>(null);
  const [heroParallaxY, setHeroParallaxY] = useState(0);
  const toastTimerRef = useRef<number | null>(null);

  const [cartEntries, setCartEntries] = useState<CartEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartEntries));
    } catch {
      // Ignore storage errors
    }
  }, [cartEntries]);

  // Subtle scroll parallax on the hero dessert frame (compositor-only transform)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 640);
        setHeroParallaxY(y * 0.14);
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const cartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );

  const cartQuantityMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const entry of cartEntries) {
      map[entry.item.id] = entry.quantity;
    }
    return map;
  }, [cartEntries]);

  const handleAddToCart = (item: MenuItem) => {
    setCartEntries((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { item, quantity: 1 }];
    });

    setAddedToast(`Added ${item.name} to your bag`);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setAddedToast(null);
    }, 2200);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCartEntries((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleClearCart = () => {
    setCartEntries([]);
  };

  const handleHeroOrderClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const wave: RippleWave = {
      id: Date.now(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    setRipples((prev) => [...prev, wave]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== wave.id));
    }, 700);

    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filtered menu items
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleCategories = useMemo(() => {
    const categoryNames =
      selectedCategory === 'All' ? MENU_CATEGORIES : [selectedCategory];

    return categoryNames
      .map((category) => {
        const items = (MENU[category] ?? []).filter((item) => {
          if (!normalizedQuery) return true;
          return (
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            category.toLowerCase().includes(normalizedQuery)
          );
        });
        return { category, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, normalizedQuery]);

  const totalVisibleItems = visibleCategories.reduce(
    (sum, g) => sum + g.items.length,
    0
  );

  return (
    <div id="top" className="min-h-screen bg-[#7A1E22] text-[#FFF4F0]">
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="pt-16">
        {/* ============================================================
            HERO SECTION — Deep Burgundy #7A1E22 with Blush Pink Ripple
           ============================================================ */}
        <section className="relative overflow-hidden bg-[#7A1E22]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
                <p className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-medium text-[#F2C4C4]">
                  <span>Casablanca</span>
                  <span aria-hidden="true">·</span>
                  <span>Boulevard Tantan &amp; Marina Mall</span>
                </p>

                <h1 className="font-display font-bold tracking-tight leading-[1.03] text-[#FFF4F0] text-[clamp(2.7rem,6vw,4.5rem)]">
                  Your daily{' '}
                  <span className="text-[#F2C4C4]">SweetSpot.</span>
                </h1>

                <p className="font-display text-xl sm:text-2xl font-medium text-[#FFF4F0]/90">
                  Dessert <span className="text-[#F2C4C4]">San Sebastian</span>{' '}
                  &amp; Sundae
                </p>

                <p className="mx-auto lg:mx-0 max-w-md text-sm sm:text-base leading-relaxed text-[#FFF4F0]/80">
                  Creamy burnt Basque cheesecake poured warm to order, signature
                  soft-serve sundaes, molten cookies, and iced matcha canned cold
                  every day until 01:00.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={handleHeroOrderClick}
                    className="relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full bg-[#F2C4C4] px-7 py-3.5 text-base font-bold text-[#7A1E22] shadow-[0_12px_28px_rgba(40,6,8,0.28)] hover:bg-[#EAB0B0] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF4F0]"
                  >
                    {ripples.map((r) => (
                      <span
                        key={r.id}
                        style={{ left: r.x, top: r.y }}
                        className="pointer-events-none absolute h-24 w-24 rounded-full bg-[#FFF4F0] animate-btn-ripple"
                        aria-hidden="true"
                      />
                    ))}
                    <ShoppingBag className="relative z-10 h-4 w-4" aria-hidden="true" />
                    <span className="relative z-10">Order now</span>
                  </button>

                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center rounded-full border-2 border-[#F2C4C4]/70 px-7 py-3 text-base font-semibold text-[#FFF4F0] hover:bg-[#F2C4C4]/15 hover:border-[#F2C4C4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C4C4]"
                  >
                    See the menu
                  </a>
                </div>

                {/* Quiet Google proof line */}
                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs sm:text-sm text-[#FFF4F0]/80">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#F2C4C4] tabular-nums">
                    <Star className="h-4 w-4 fill-[#F2C4C4] text-[#F2C4C4]" aria-hidden="true" />
                    4.2
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">449 Google reviews</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">1–100 MAD</span>
                </div>
              </div>

              {/* Right Dessert Photo Frame with Blush Pink Ripple & Parallax */}
              <div className="lg:col-span-6 flex items-center justify-center relative py-6">
                <div className="relative w-full max-w-[440px]">
                  {/* Ambient blush pink ripple rings behind the photo */}
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[92%] w-[92%] rounded-full border-2 border-[#F2C4C4]/45 hero-ripple-ring"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[92%] w-[92%] rounded-full bg-[#F2C4C4]/14 hero-ripple-ring-delayed"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F2C4C4]/12 blur-2xl"
                    aria-hidden="true"
                  />

                  {/* Transparent cutout cheesecake floating over the blush pink ripples */}
                  <div
                    style={{
                      transform: `translate3d(0, ${heroParallaxY}px, 0)`,
                    }}
                    className="relative z-10 flex flex-col items-center will-change-transform"
                  >
                    <img
                      src="/assets/sweetspot/hero-original-san-sebastian-transparent.png"
                      alt="SweetSpot San Sébastien burnt Basque cheesecake with glossy pistachio cream and crushed pistachios on a blush pink ceramic plate"
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full max-w-[440px] h-auto object-contain select-none drop-shadow-[0_28px_44px_rgba(32,5,7,0.55)]"
                    />

                    <div className="mt-4 flex items-center justify-center gap-4">
                      <div className="text-left">
                        <p className="text-xs font-medium text-[#F2C4C4]">
                          House Signature
                        </p>
                        <p className="font-display text-xl font-bold text-[#FFF4F0] leading-tight">
                          San Sébastien
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(MENU['Délices'][2])}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C4C4] px-4 py-2 text-xs font-bold text-[#7A1E22] hover:bg-[#EAB0B0] active:scale-[0.97] transition-all cursor-pointer tabular-nums shrink-0 shadow-[0_8px_20px_rgba(32,5,7,0.35)]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        45 MAD
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ============================================================
              HIGHLIGHTS ROW — Instagram-Style Round Bubbles
             ============================================================ */}
          <div className="relative border-t border-[#FFF4F0]/12 bg-[#6E1A1E]/70">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-14">
                <div className="text-center sm:text-left">
                  <p className="text-xs font-semibold text-[#F2C4C4]">
                    Daily stories
                  </p>
                  <p className="font-display text-lg font-semibold text-[#FFF4F0]">
                    Tap a bubble to peek inside
                  </p>
                </div>

                <div className="flex items-center gap-8 sm:gap-10">
                  {HIGHLIGHTS.map((highlight) => (
                    <button
                      key={highlight.id}
                      type="button"
                      onClick={() => setActiveStory(highlight)}
                      className="group flex flex-col items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C4C4] rounded-2xl p-1 cursor-pointer"
                    >
                      <span className="relative block h-20 w-20 sm:h-24 sm:w-24 rounded-full p-[3px] bg-gradient-to-tr from-[#F2C4C4] via-[#FFF4F0] to-[#E5989B] transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
                        <span className="block h-full w-full rounded-full overflow-hidden ring-[3px] ring-[#7A1E22]">
                          <LazyImage
                            src={highlight.coverImage}
                            alt={`${highlight.label} — ${highlight.subtitle}`}
                            className="h-full w-full rounded-full"
                          />
                        </span>
                      </span>
                      <span className="text-center">
                        <span className="block font-display text-sm font-semibold text-[#FFF4F0] group-hover:text-[#F2C4C4] transition-colors">
                          {highlight.label}
                        </span>
                        <span className="block text-xs text-[#FFF4F0]/70">
                          {highlight.subtitle}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            MENU SECTION — Warm Cream #FFF4F0 Surface with Category Tabs & Search
           ============================================================ */}
        <section
          id="menu"
          className="scroll-mt-16 bg-[#FFF4F0] text-[#3D181A] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <RevealSection>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <p className="text-sm font-semibold text-[#7A1E22]/75">
                    Freshly crafted in Casablanca
                  </p>
                  <h2 className="mt-1 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#7A1E22]">
                    Our sweet{' '}
                    <span className="text-[#B85A60]">menu</span>
                  </h2>
                </div>

                {/* Search Input */}
                <div className="relative w-full md:w-80">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7A1E22]/60"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search cookies, matcha, sundae..."
                    aria-label="Search menu items"
                    className="w-full rounded-full border border-[#7A1E22]/20 bg-white py-3 pl-11 pr-10 text-sm text-[#3D181A] placeholder:text-[#3D181A]/45 shadow-xs focus:border-[#7A1E22] focus:outline-none focus:ring-2 focus:ring-[#F2C4C4]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full text-[#7A1E22]/70 hover:bg-[#F2C4C4]/50 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Horizontal Category Tabs */}
              <div
                role="tablist"
                aria-label="Menu categories"
                className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
              >
                {['All', ...MENU_CATEGORIES].map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E22] ${
                        isActive
                          ? 'bg-[#7A1E22] text-[#FFF4F0] shadow-xs'
                          : 'bg-[#F2C4C4]/35 text-[#7A1E22] hover:bg-[#F2C4C4]/65'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-[#3D181A]/65">
                <span className="tabular-nums">
                  Showing {totalVisibleItems} treat
                  {totalVisibleItems === 1 ? '' : 's'}
                  {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
                </span>
                <span>Prices in Moroccan Dirham (MAD)</span>
              </div>
            </RevealSection>

            {/* Menu Cards grouped by category */}
            {visibleCategories.length === 0 ? (
              <div className="mt-12 rounded-3xl bg-white p-12 text-center border border-[#7A1E22]/10">
                <p className="font-display text-2xl font-bold text-[#7A1E22]">
                  Nothing matches "{searchQuery}"
                </p>
                <p className="mt-2 text-sm text-[#3D181A]/75">
                  Try searching for San Sébastien, Matcha, Cookie, or Sundae.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-6 rounded-full bg-[#F2C4C4] px-6 py-2.5 text-sm font-bold text-[#7A1E22] hover:bg-[#EAB0B0] transition-colors cursor-pointer"
                >
                  Show full menu
                </button>
              </div>
            ) : (
              <div className="mt-10 space-y-14">
                {visibleCategories.map(({ category, items }) => (
                  <RevealSection key={category}>
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#7A1E22]/15 pb-3 mb-6">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#7A1E22]">
                        {category}
                      </h3>
                      <span className="text-xs font-medium text-[#7A1E22]/65 tabular-nums">
                        {items.length} item{items.length === 1 ? '' : 's'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {items.map((item) => {
                        const qtyInBag = cartQuantityMap[item.id] ?? 0;
                        return (
                          <article
                            key={item.id}
                            className="group flex flex-col rounded-[26px] bg-white overflow-hidden shadow-[0_6px_24px_rgba(122,30,34,0.06)] hover:shadow-[0_14px_34px_rgba(122,30,34,0.12)] transition-all duration-200 hover:-translate-y-0.5"
                          >
                            <div className="relative aspect-square w-full overflow-hidden bg-[#5C1418]">
                              <LazyImage
                                src={item.image}
                                alt={`${item.name} — ${item.description}`}
                                className="h-full w-full"
                                imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                              />
                              {item.badge && (
                                <span className="absolute left-3.5 top-3.5 rounded-md bg-[#7A1E22]/90 px-2.5 py-1 text-[11px] font-semibold text-[#FFF4F0] backdrop-blur-xs">
                                  {item.badge}
                                </span>
                              )}
                            </div>

                            <div className="flex flex-1 flex-col p-5">
                              <div className="flex items-start justify-between gap-3">
                                <h4 className="font-display text-lg font-bold text-[#7A1E22] leading-snug">
                                  {item.name}
                                </h4>
                                <span className="font-display text-lg font-bold text-[#7A1E22] tabular-nums shrink-0">
                                  {item.price}{' '}
                                  <span className="text-xs font-sans font-semibold text-[#7A1E22]/70">
                                    MAD
                                  </span>
                                </span>
                              </div>

                              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#3D181A]/75">
                                {item.description}
                              </p>

                              <div className="mt-5 flex items-center justify-between gap-3 pt-3 border-t border-[#7A1E22]/8">
                                <span className="text-xs font-medium text-[#7A1E22]/70 tabular-nums">
                                  {qtyInBag > 0
                                    ? `${qtyInBag} in bag`
                                    : 'Ready fresh daily'}
                                </span>

                                <button
                                  type="button"
                                  onClick={() => handleAddToCart(item)}
                                  aria-label={`Add ${item.name} (${item.price} MAD) to cart`}
                                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F2C4C4] text-[#7A1E22] hover:bg-[#EAB0B0] active:scale-90 transition-all cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E22]"
                                >
                                  <Plus className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </RevealSection>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ============================================================
            LOCATIONS — "Find your Sweetspot" (Deep Burgundy #7A1E22)
           ============================================================ */}
        <section
          id="locations"
          className="scroll-mt-16 bg-[#7A1E22] text-[#FFF4F0] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <RevealSection>
              <div className="max-w-xl">
                <p className="text-sm font-medium text-[#F2C4C4]">
                  Two Casablanca addresses
                </p>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFF4F0]">
                  Find your{' '}
                  <span className="text-[#F2C4C4]">Sweetspot</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#FFF4F0]/80 leading-relaxed">
                  Drop by for dine-in cheesecake nights on Boulevard Tantan or
                  grab an iced matcha on the go at Marina Mall.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                {LOCATIONS.map((loc) => (
                  <article
                    key={loc.id}
                    className="flex flex-col rounded-[30px] overflow-hidden bg-[#5C1418] shadow-[0_18px_40px_rgba(32,5,7,0.32)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <LazyImage
                        src={loc.image}
                        alt={`SweetSpot ${loc.name} in Casablanca`}
                        className="h-full w-full"
                      />
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#5C1418] to-transparent"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-8 pt-4">
                      <p className="text-xs font-semibold text-[#F2C4C4]">
                        {loc.tag}
                      </p>
                      <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#FFF4F0]">
                        {loc.name}
                      </h3>

                      <div className="mt-5 space-y-3 text-sm text-[#FFF4F0]/85 flex-1">
                        <p className="flex items-start gap-2.5">
                          <MapPin
                            className="h-4 w-4 text-[#F2C4C4] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{loc.address}</span>
                        </p>
                        <p className="flex items-start gap-2.5">
                          <Clock
                            className="h-4 w-4 text-[#F2C4C4] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{loc.hours}</span>
                        </p>
                        <p className="flex items-start gap-2.5">
                          <Phone
                            className="h-4 w-4 text-[#F2C4C4] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <a
                            href={`tel:${loc.phone.replace(/\s+/g, '')}`}
                            className="hover:text-[#F2C4C4] transition-colors tabular-nums"
                          >
                            {loc.phone}
                          </a>
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#FFF4F0]/12">
                        <span className="text-xs text-[#FFF4F0]/70">
                          {loc.note}
                        </span>
                        <a
                          href={loc.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C4C4] px-5 py-2.5 text-sm font-bold text-[#7A1E22] hover:bg-[#EAB0B0] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF4F0]"
                        >
                          <span>Get directions</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ============================================================
            INSTAGRAM STRIP — 6 Photo Tiles Linking to @sweetspot_maroc
           ============================================================ */}
        <section
          id="instagram"
          className="scroll-mt-16 bg-[#FFF4F0] text-[#3D181A] py-16 lg:py-22"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <RevealSection>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-sm font-semibold text-[#7A1E22]/75">
                    Fresh pours &amp; late-night cravings
                  </p>
                  <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#7A1E22]">
                    Follow{' '}
                    <span className="text-[#B85A60]">@sweetspot_maroc</span>
                  </h2>
                </div>

                <a
                  href="https://www.instagram.com/sweetspot_maroc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#7A1E22] px-5 py-2.5 text-sm font-semibold text-[#FFF4F0] hover:bg-[#5C1418] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C4C4]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Open Instagram</span>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
                {INSTAGRAM_TILES.map((tile) => (
                  <a
                    key={tile.id}
                    href="https://www.instagram.com/sweetspot_maroc/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${tile.caption} — view on @sweetspot_maroc Instagram`}
                    className="group relative aspect-square rounded-2xl overflow-hidden bg-[#5C1418] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E22]"
                  >
                    <LazyImage
                      src={tile.image}
                      alt={tile.alt}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3F0B0E]/85 via-[#3F0B0E]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3"
                      aria-hidden="true"
                    >
                      <span className="text-xs font-medium text-[#FFF4F0] leading-snug">
                        {tile.caption}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </RevealSection>
          </div>
        </section>
      </main>

      {/* ============================================================
          FOOTER — Logo, Addresses, Instagram, Google Maps Link
         ============================================================ */}
      <footer className="bg-[#5C1418] text-[#FFF4F0] border-t border-[#FFF4F0]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <SweetSpotLogo size="md" />
              <p className="font-display text-lg text-[#F2C4C4]">
                Your daily SweetSpot
              </p>
              <p className="max-w-sm text-sm text-[#FFF4F0]/75 leading-relaxed">
                Casablanca&apos;s playful dessert &amp; specialty coffee corner —
                home of burnt San Sébastien cheesecake, Kunafa Pistache Crispy
                Rice, and signature sundaes.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm">
              <h3 className="font-display text-base font-bold text-[#F2C4C4]">
                Casablanca Locations
              </h3>
              <p className="text-[#FFF4F0]/85 leading-relaxed">
                <strong className="text-[#FFF4F0]">Boulevard Tantan:</strong> 3
                Av. Mohamed Sijilmassi, Casablanca 20250
              </p>
              <p className="text-[#FFF4F0]/85 leading-relaxed">
                <strong className="text-[#FFF4F0]">Marina Mall:</strong> Bd des
                Almohades, Casablanca 20000
              </p>
              <p className="text-[#FFF4F0]/85 tabular-nums">
                Phone:{' '}
                <a
                  href="tel:0728377961"
                  className="hover:text-[#F2C4C4] underline decoration-[#F2C4C4]/40 underline-offset-4"
                >
                  07 28 37 79 61
                </a>
              </p>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <h3 className="font-display text-base font-bold text-[#F2C4C4]">
                Connect
              </h3>
              <ul className="space-y-2.5 text-[#FFF4F0]/85">
                <li>
                  <a
                    href="https://www.instagram.com/sweetspot_maroc/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#F2C4C4] transition-colors"
                  >
                    <Instagram className="h-4 w-4 text-[#F2C4C4]" aria-hidden="true" />
                    @sweetspot_maroc
                  </a>
                </li>
                <li>
                  <a
                    href={LOCATIONS[0].mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#F2C4C4] transition-colors"
                  >
                    <MapPin className="h-4 w-4 text-[#F2C4C4]" aria-hidden="true" />
                    Google Maps (Blvd Tantan)
                  </a>
                </li>
                <li>
                  <a
                    href={LOCATIONS[1].mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#F2C4C4] transition-colors"
                  >
                    <MapPin className="h-4 w-4 text-[#F2C4C4]" aria-hidden="true" />
                    Google Maps (Marina Mall)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#FFF4F0]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF4F0]/60">
            <p>© {new Date().getFullYear()} SweetSpot Casablanca. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#menu" className="hover:text-[#F2C4C4] transition-colors">
                Menu
              </a>
              <a href="#locations" className="hover:text-[#F2C4C4] transition-colors">
                Locations
              </a>
              <a href="#top" className="hover:text-[#F2C4C4] transition-colors">
                Back to top
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Added-to-cart floating feedback toast */}
      {addedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 rounded-full bg-[#430D10] px-5 py-3 text-sm font-medium text-[#FFF4F0] shadow-[0_12px_30px_rgba(25,4,5,0.45)] ring-1 ring-[#F2C4C4]/35 whitespace-nowrap"
        >
          <span>{addedToast}</span>
          <button
            type="button"
            onClick={() => {
              setAddedToast(null);
              setCartOpen(true);
            }}
            className="text-[#F2C4C4] font-bold hover:underline cursor-pointer"
          >
            View bag
          </button>
        </div>
      )}

      {/* Interactive Highlights Story Viewer */}
      <StoryModal story={activeStory} onClose={() => setActiveStory(null)} />

      {/* Slide-over Cart & Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        entries={cartEntries}
        onUpdateQty={handleUpdateQty}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
