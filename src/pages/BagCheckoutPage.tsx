import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { PageRoute } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

interface BagCheckoutPageProps {
  onNavigate: (route: PageRoute, options?: { productId?: string }) => void;
}

export function BagCheckoutPage({ onNavigate }: BagCheckoutPageProps) {
  const {
    bagItemsDetailed,
    bagCount,
    subtotal,
    shipping,
    total,
    updateBagQty,
    removeFromBag,
    placeOrder,
    lastOrder,
    clearLastOrder,
    loadSampleBag,
  } = useStore();

  const [firstName, setFirstName] = useState('Maya');
  const [lastName, setLastName] = useState('Lin');
  const [street, setStreet] = useState('742 Evergreen Terrace, Apt 4B');
  const [city, setCity] = useState('Portland');
  const [postalCode, setPostalCode] = useState('97205');

  const remainingForFreeShipping = Math.max(0, 50 - subtotal);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (bagItemsDetailed.length === 0) return;
    placeOrder(`${firstName.trim()} ${lastName.trim()}`, `${street.trim()}, ${city.trim()} ${postalCode.trim()}`);
  };

  if (lastOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-16 animate-fade-in">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-8 md:p-12 flex flex-col items-center text-center gap-6">
          <div className="w-14 h-14 rounded-full bg-primary-container text-primary flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" strokeWidth={1.75} />
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-body text-label-md text-primary">Order Confirmed</p>
            <h1 className="font-headline text-headline-lg text-on-surface">
              Thank you for choosing Glowé, {lastOrder.customerName.split(' ')[0]}.
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Order {lastOrder.orderNumber} · Placed {lastOrder.placedAt} · Preparing shipment
            </p>
          </div>

          <div className="w-full bg-surface-container-low border border-outline-variant rounded-md p-6 text-left flex flex-col gap-4">
            <div className="flex flex-col gap-2 border-b border-outline-variant pb-4">
              {lastOrder.items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-4 font-body text-body-md"
                >
                  <span className="text-on-surface">
                    {product.name}{' '}
                    <span className="text-on-surface-variant tabular-nums">
                      × {quantity}
                    </span>
                  </span>
                  <span className="text-on-surface tabular-nums">
                    ${(product.price * quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between font-headline text-headline-sm text-on-surface">
              <span>Total Paid</span>
              <span className="tabular-nums">${lastOrder.total.toFixed(2)}</span>
            </div>
            <p className="font-body text-label-md text-on-surface-variant">
              Shipping to: {lastOrder.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => {
                clearLastOrder();
                onNavigate('shop');
              }}
              className="rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg hover:bg-on-primary-container cursor-pointer"
            >
              Continue Shopping
            </button>
            <button
              type="button"
              onClick={() => {
                clearLastOrder();
                onNavigate('home');
              }}
              className="rounded-full bg-surface-container-lowest border border-outline-variant px-8 py-4 font-body text-label-lg text-on-surface hover:bg-secondary-container cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-8 border-b border-outline-variant">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Your Glowé Bag
            </h1>
            <p className="font-body text-body-md text-on-surface-variant mt-1">
              {subtotal === 0
                ? 'Free standard shipping on orders over $50.'
                : remainingForFreeShipping === 0
                ? 'You have unlocked free standard shipping.'
                : `Add $${remainingForFreeShipping.toFixed(2)} more to unlock free standard shipping.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="font-body text-label-lg text-primary hover:text-on-primary-container inline-flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </button>
        </div>
      </section>

      {bagItemsDetailed.length === 0 ? (
        <section className="max-w-3xl mx-auto px-4 md:px-8 py-16 text-center">
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-12 flex flex-col items-center gap-4">
            <ShoppingBag className="w-10 h-10 text-outline" strokeWidth={1.5} />
            <h2 className="font-headline text-headline-md text-on-surface">
              Your bag is currently empty
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Explore our gentle daily essentials or start with our curated 3-step routine bag.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg hover:bg-on-primary-container cursor-pointer"
              >
                Shop Skincare
              </button>
              <button
                type="button"
                onClick={loadSampleBag}
                className="rounded-full bg-surface-container-lowest border border-outline-variant px-8 py-4 font-body text-label-lg text-on-surface hover:bg-secondary-container cursor-pointer"
              >
                Load 3-Step Essentials
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Cart Items & Shipping */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                {bagItemsDetailed.map(({ product, quantity }) => (
                  <article
                    key={product.id}
                    className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <button
                        type="button"
                        onClick={() => onNavigate('product', { productId: product.id })}
                        className="w-16 h-16 rounded overflow-hidden shrink-0 cursor-pointer"
                      >
                        <SafeImage
                          src={product.image}
                          alt={product.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <div className="min-w-0">
                        <h2 className="font-title text-title-md text-on-surface truncate">
                          <button
                            type="button"
                            onClick={() => onNavigate('product', { productId: product.id })}
                            className="hover:text-primary cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h2>
                        <p className="font-body text-body-md text-on-surface-variant">
                          {product.sizeLabel} · {product.stepLabel}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="inline-flex items-center rounded-full bg-surface border border-outline-variant px-1 py-0.5 gap-2">
                        <button
                          type="button"
                          onClick={() => updateBagQty(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-surface-container cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-body text-label-md tabular-nums min-w-4 text-center">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateBagQty(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-surface-container cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-title text-title-md text-on-surface tabular-nums min-w-12 text-right">
                        ${product.price * quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromBag(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-surface-container cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Shipping Details */}
              <form
                onSubmit={handleSubmit}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-8 flex flex-col gap-4"
              >
                <h2 className="font-headline text-headline-md text-on-surface">
                  Shipping &amp; Payment
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="font-body text-label-md text-on-surface">
                      First Name
                    </span>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-body text-label-md text-on-surface">
                      Last Name
                    </span>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1">
                  <span className="font-body text-label-md text-on-surface">
                    Street Address
                  </span>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="font-body text-label-md text-on-surface">
                      City
                    </span>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-body text-label-md text-on-surface">
                      Postal Code
                    </span>
                    <input
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  className="mt-2 w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary py-4 font-body text-label-lg tabular-nums hover:bg-on-primary-container transition-colors cursor-pointer"
                >
                  Place Order — ${total.toFixed(2)}
                </button>
              </form>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-surface-container-low border border-outline-variant rounded-lg p-8 flex flex-col gap-6">
              <h2 className="font-headline text-headline-md text-on-surface">
                Order Summary
              </h2>
              <div className="flex flex-col gap-2 border-b border-outline-variant pb-4 font-body text-body-md text-on-surface-variant">
                <div className="flex justify-between">
                  <span>
                    Subtotal ({bagCount} {bagCount === 1 ? 'item' : 'items'})
                  </span>
                  <span className="tabular-nums text-on-surface">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-primary' : 'text-on-surface tabular-nums'}>
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span className="tabular-nums text-on-surface">$0.00</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline font-headline text-headline-md text-on-surface">
                <span>Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <div className="bg-tertiary-container border border-outline-variant rounded-md p-4 flex items-center gap-2">
                <ShieldCheck
                  className="w-5 h-5 text-on-tertiary-container shrink-0"
                  strokeWidth={1.75}
                />
                <p className="font-body text-label-md text-on-tertiary-container">
                  30-day gentle skin guarantee &amp; free returns.
                </p>
              </div>
            </aside>
          </div>
        </section>
      )}
    </div>
  );
}
