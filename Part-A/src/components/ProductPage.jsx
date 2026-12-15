import { useEffect, useState } from 'react';
import { AlertTriangle, ChevronDown, Coffee, RefreshCw } from 'lucide-react';
import {
  DEFAULT_PRODUCT_ID,
  FALLBACK_IMAGE_SRC,
  SUPPORTED_PRODUCTS,
  getProductConfigById,
  sanitizeQuantity,
  validateProductData,
} from '../utils/validators';
import ProductGallery from './ProductGallery';
import ProductDetails from './ProductDetails';
import Benefits from './Benefits';
import Ingredients from './Ingredients';
import HowToServe from './HowToServe';
import FAQ from './FAQ';
import Reviews from './Reviews';

const PRODUCT_THUMB_MAP = {
  'classic-cold-brew': '/images/classic-can-hero.jpg',
  'hazelnut-cold-brew': '/images/hazelnut-can-hero.jpg',
  'vanilla-cold-brew': '/images/vanilla-hero.jpg',
  'mocha-cold-brew': '/images/mocha-hero.jpg',
};

export default function ProductPage({
  selectedProductId,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
  addedFeedback,
}) {
  const [catalog, setCatalog] = useState(SUPPORTED_PRODUCTS);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [reloadNonce, setReloadNonce] = useState(0);

  useEffect(() => {
    let active = true;
    async function loadCatalog() {
      try {
        const res = await fetch('/data/products/catalog.json', { cache: 'no-store' });
        if (!res.ok) return;
        const list = await res.json();
        if (
          active &&
          Array.isArray(list) &&
          list.length > 0 &&
          list.every((item) => item && item.id && item.label && item.jsonPath)
        ) {
          setCatalog(list);
        }
      } catch {
        // Keep SUPPORTED_PRODUCTS fallback safely
      }
    }
    loadCatalog();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadSelectedProduct() {
      setLoading(true);
      setError(null);
      setQuantity(1);

      const productConfig = getProductConfigById(selectedProductId, catalog);
      if (!productConfig) {
        if (!active) return;
        setProduct(null);
        setError(
          `Unknown product selection "${selectedProductId}". Please choose one of our available Daily Brew cold brew packs.`
        );
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(productConfig.jsonPath, {
          signal: controller.signal,
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error(
            `Could not load product configuration (${response.status} ${response.statusText}).`
          );
        }

        let rawJson;
        try {
          rawJson = await response.json();
        } catch {
          throw new Error('Product JSON file contains malformed JSON syntax.');
        }

        const validation = validateProductData(rawJson);
        if (!validation.valid) {
          throw new Error(validation.error);
        }

        if (!active) return;
        setProduct(validation.data);
        setError(null);
      } catch (err) {
        if (err.name === 'AbortError' || !active) return;
        setProduct(null);
        setError(err.message || 'Unable to load product details right now.');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSelectedProduct();

    return () => {
      active = false;
      controller.abort();
    };
  }, [selectedProductId, reloadNonce, catalog]);

  const handleQuantityChange = (nextQty) => {
    setQuantity(sanitizeQuantity(nextQty));
  };

  const heroBackdropSrc =
    product?.images?.[0]?.src ||
    PRODUCT_THUMB_MAP[selectedProductId] ||
    '/images/classic-can-hero.jpg';

  return (
    <main id="home">
      {/* Crush-Style Full-Bleed Atmospheric Hero */}
      <section className="crush-hero-section" aria-label="Welcome to Daily Brew">
        <div className="crush-hero-backdrop" aria-hidden="true">
          <img
            src={heroBackdropSrc}
            alt=""
            className="crush-hero-bg-img"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE_SRC;
            }}
          />
        </div>

        <div className="container crush-hero-inner">
          <div className="crush-hero-copy">
            <h2 className="hero-h2">Welcome To</h2>
            <h1 className="hero-h1">Daily Brew</h1>
            <p className="hero-para">We Serve Good Cold Brew Everyday</p>
          </div>

          <div className="crush-hero-actions">
            <a href="#product-showcase" className="crush-hero-cta">
              Explore Cold Brews
            </a>
          </div>

          <a
            href="#about-us"
            className="crush-scroll-cue"
            aria-label="Scroll to About Daily Brew"
          >
            <ChevronDown size={20} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Crush-Style Centered Editorial About Section */}
      <section id="about-us" className="crush-about-section">
        <div className="container">
          <div className="crush-about-inner">
            <h2 className="small-title">
              About <span>Daily Brew</span>
            </h2>
            <p className="crush-about-dec">
              At <strong>Daily Brew</strong>, cold brew is not just a beverage; it’s a daily
              ritual, a pause between moments, and a reason to slow down. Born from a love
              for well-crafted brews and single-origin Chikmagalur Arabica, we steep every
              micro-batch in cold triple-filtered water for 18 hours before sealing in
              chilled 200 ml aluminum cans.
            </p>

            <div className="crush-about-stats">
              <div className="crush-stat-box">
                <strong>18 hrs</strong>
                <span>Cold-water extraction</span>
              </div>
              <div className="crush-stat-box">
                <strong>100%</strong>
                <span>Single-origin Arabica</span>
              </div>
              <div className="crush-stat-box">
                <strong>-65%</strong>
                <span>Lower acidity vs hot brew</span>
              </div>
              <div className="crush-stat-box">
                <strong>200 ml</strong>
                <span>Ready-to-pour chilled cans</span>
              </div>
            </div>

            <div className="crush-about-btn-wrap">
              <a href="#product-showcase" className="btn btn-crush-outline">
                Shop Collection
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="product-showcase" className="product-hero-section">
        <div className="container">
          {/* Crush-Style Circular Flavor Showcase */}
          <div className="crush-menu-header">
            <h2 className="small-title">
              Our <span>Cold Brew</span>
            </h2>
            <p className="crush-menu-para">
              Smooth, low-acid small-batch cold brews crafted for effortless daily sipping.
              Select any flavor below to inspect pack details and order.
            </p>
          </div>

          <div
            className="crush-menu-grid"
            role="group"
            aria-label="Choose Cold Brew flavor"
          >
            {catalog.map((item) => {
              const isActive = selectedProductId === item.id;
              const thumbSrc = PRODUCT_THUMB_MAP[item.id] || FALLBACK_IMAGE_SRC;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`crush-menu-card ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => onSelectProduct(item.id)}
                >
                  <div className="crush-menu-img-wrap">
                    <img
                      src={thumbSrc}
                      alt={item.label}
                      className="crush-menu-img"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE_SRC;
                      }}
                    />
                    <span className="crush-menu-hover-icon" aria-hidden="true">
                      <Coffee size={22} />
                    </span>
                  </div>
                  <p className="crush-menu-title">{item.label}</p>
                  <span className="crush-menu-sub">{item.shortNote}</span>
                </button>
              );
            })}
          </div>

          {/* Breadcrumb & Active SKU Bar */}
          <div className="showcase-topbar">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="#home">Home</a>
              <span aria-hidden="true">/</span>
              <a href="#product-showcase">Shop</a>
              <span aria-hidden="true">/</span>
              <span className="breadcrumb-current">
                {product ? product.name : 'Cold Brew'}
              </span>
            </nav>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="product-skeleton" role="status" aria-live="polite">
              <div className="skeleton-gallery" />
              <div className="skeleton-details">
                <div className="skeleton-line short" />
                <div className="skeleton-line title" />
                <div className="skeleton-line medium" />
                <div className="skeleton-box" />
                <div className="skeleton-line" />
                <div className="skeleton-line" />
              </div>
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="error-panel" role="alert">
              <div className="error-icon" aria-hidden="true">
                <AlertTriangle size={28} />
              </div>
              <h2>Unable to Display Product</h2>
              <p>{error}</p>
              <div className="error-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setReloadNonce((n) => n + 1)}
                >
                  <RefreshCw size={16} aria-hidden="true" />
                  <span>Retry Loading</span>
                </button>
                {selectedProductId !== DEFAULT_PRODUCT_ID && (
                  <button
                    type="button"
                    className="btn btn-accent"
                    onClick={() => onSelectProduct(DEFAULT_PRODUCT_ID)}
                  >
                    <Coffee size={16} aria-hidden="true" />
                    <span>Load Classic Cold Brew</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Validated Product Showcase */}
          {!loading && !error && product && (
            <div className="product-grid">
              <ProductGallery
                key={product.id}
                images={product.images}
                productName={product.name}
                discountLabel={product.discountLabel}
                badge={product.badge}
              />

              <ProductDetails
                product={product}
                quantity={quantity}
                onQuantityChange={handleQuantityChange}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
                addedFeedback={addedFeedback}
              />
            </div>
          )}
        </div>
      </section>

      {!loading && !error && product && (
        <>
          <Benefits benefits={product.benefits} productName={product.name} />

          <Ingredients ingredients={product.ingredients} />

          <HowToServe steps={product.howToServe} />

          <FAQ key={product.id} faqs={product.faqs} />

          <Reviews reviews={product.reviews} />
        </>
      )}
    </main>
  );
}
