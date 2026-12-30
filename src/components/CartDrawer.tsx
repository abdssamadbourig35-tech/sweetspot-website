import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import type { MenuItem } from '../data/menu';
import { LOCATIONS } from '../data/menu';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

type FulfillmentMode = 'pickup' | 'delivery';

interface OrderConfirmation {
  orderNumber: string;
  mode: FulfillmentMode;
  branchName: string;
  customerName: string;
  phone: string;
  address: string;
  items: CartEntry[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearCart: () => void;
}

const DELIVERY_FEE = 15;

export function CartDrawer({
  open,
  onClose,
  entries,
  onUpdateQty,
  onClearCart,
}: CartDrawerProps) {
  const [mode, setMode] = useState<FulfillmentMode>('pickup');
  const [branchId, setBranchId] = useState(LOCATIONS[0].id);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = entries.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
  const deliveryFee = mode === 'delivery' && entries.length > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;
  const selectedBranch =
    LOCATIONS.find((loc) => loc.id === branchId) ?? LOCATIONS[0];

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (entries.length === 0) return;

    if (!customerName.trim()) {
      setFormError('Please enter your name to place the order.');
      return;
    }
    if (mode === 'delivery' && !address.trim()) {
      setFormError('Please enter your Casablanca delivery address.');
      return;
    }

    setFormError('');
    const orderNum = `SS-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      orderNumber: orderNum,
      mode,
      branchName: selectedBranch.name,
      customerName: customerName.trim(),
      phone: phone.trim() || 'Provided at handoff',
      address: address.trim(),
      items: [...entries],
      subtotal,
      deliveryFee,
      total,
    });
    onClearCart();
  };

  const handleStartNewOrder = () => {
    setConfirmation(null);
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your SweetSpot cart"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart drawer"
        onClick={onClose}
        className="absolute inset-0 bg-[#2A0709]/65 backdrop-blur-xs cursor-pointer"
      />

      {/* Drawer panel */}
      <aside className="relative flex h-full w-full max-w-md flex-col bg-[#FFF4F0] text-[#3D181A] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#7A1E22]/12 px-5 py-4 bg-[#FFF4F0]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#7A1E22]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#7A1E22]">
              {confirmation ? 'Order Confirmed' : 'Your SweetSpot Bag'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#7A1E22] hover:bg-[#7A1E22]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E22] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {confirmation ? (
            <div className="space-y-5">
              <div className="rounded-3xl bg-[#7A1E22] p-6 text-center text-[#FFF4F0]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F2C4C4] text-[#7A1E22]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-medium tracking-wide text-[#F2C4C4]">
                  Order {confirmation.orderNumber}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#FFF4F0]">
                  Sweet choice, {confirmation.customerName}!
                </h3>
                <p className="mt-2 text-sm text-[#FFF4F0]/85 leading-relaxed">
                  {confirmation.mode === 'pickup'
                    ? `We are preparing your order for pickup at ${confirmation.branchName}.`
                    : `We are preparing your order for delivery to ${confirmation.address}.`}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 shadow-xs border border-[#7A1E22]/10 space-y-3">
                <h4 className="font-display text-base font-semibold text-[#7A1E22]">
                  Order Summary
                </h4>
                <ul className="divide-y divide-[#7A1E22]/10 text-sm">
                  {confirmation.items.map(({ item, quantity }) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-2"
                    >
                      <span className="text-[#3D181A]">
                        <span className="font-semibold tabular-nums">
                          {quantity}×
                        </span>{' '}
                        {item.name}
                      </span>
                      <span className="font-semibold text-[#7A1E22] tabular-nums shrink-0">
                        {item.price * quantity} MAD
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#7A1E22]/15 pt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#3D181A]/80">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{confirmation.subtotal} MAD</span>
                  </div>
                  <div className="flex justify-between text-[#3D181A]/80">
                    <span>
                      {confirmation.mode === 'delivery'
                        ? 'Delivery (Casablanca)'
                        : 'Pickup'}
                    </span>
                    <span className="tabular-nums">
                      {confirmation.deliveryFee > 0
                        ? `${confirmation.deliveryFee} MAD`
                        : 'Free'}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 font-display text-lg font-bold text-[#7A1E22]">
                    <span>Total</span>
                    <span className="tabular-nums">{confirmation.total} MAD</span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#3D181A]/75 text-center leading-relaxed">
                This is a demo order confirmation. For live delivery, call us at{' '}
                <span className="font-semibold text-[#7A1E22]">07 28 37 79 61</span>{' '}
                or visit Boulevard Tantan / Marina Mall.
              </div>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-16">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F2C4C4]/45 text-[#7A1E22]">
                <ShoppingBag className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#7A1E22]">
                Your bag is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#3D181A]/75">
                Tap the pink <span className="font-semibold">+</span> button on
                any San Sébastien, sundae, cookie, or matcha to get started.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#7A1E22] px-6 py-2.5 text-sm font-semibold text-[#FFF4F0] hover:bg-[#5C1418] transition-colors"
              >
                Browse the menu
              </a>
            </div>
          ) : (
            <form id="sweetspot-checkout-form" onSubmit={handleCheckout} className="space-y-6">
              {/* Fulfillment mode toggle */}
              <div>
                <p className="text-xs font-semibold text-[#7A1E22]/80 mb-2">
                  How would you like your order?
                </p>
                <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#7A1E22]/8 p-1.5">
                  <button
                    type="button"
                    onClick={() => setMode('pickup')}
                    className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                      mode === 'pickup'
                        ? 'bg-[#7A1E22] text-[#FFF4F0] shadow-xs'
                        : 'text-[#7A1E22] hover:bg-[#FFF4F0]'
                    }`}
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Pickup
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('delivery')}
                    className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                      mode === 'delivery'
                        ? 'bg-[#7A1E22] text-[#FFF4F0] shadow-xs'
                        : 'text-[#7A1E22] hover:bg-[#FFF4F0]'
                    }`}
                  >
                    <Truck className="h-4 w-4" aria-hidden="true" />
                    Delivery
                  </button>
                </div>
              </div>

              {/* Items list */}
              <ul className="space-y-3">
                {entries.map(({ item, quantity }) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-xs border border-[#7A1E22]/8"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-xl object-cover shrink-0 bg-[#5C1418]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-semibold text-[#7A1E22] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs font-medium text-[#3D181A]/75 tabular-nums mt-0.5">
                        {item.price} MAD each
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F2C4C4]/60 text-[#7A1E22] hover:bg-[#F2C4C4] transition-colors cursor-pointer"
                        >
                          {quantity === 1 ? (
                            <Trash2 className="h-3.5 w-3.5" />
                          ) : (
                            <Minus className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className="min-w-5 text-center text-sm font-bold text-[#3D181A] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F2C4C4] text-[#7A1E22] hover:bg-[#EAB0B0] transition-colors cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-[#7A1E22] tabular-nums shrink-0 pr-1">
                      {item.price * quantity} MAD
                    </p>
                  </li>
                ))}
              </ul>

              {/* Customer / Location details */}
              <div className="space-y-3 rounded-2xl bg-white p-4 border border-[#7A1E22]/10">
                <h3 className="font-display text-sm font-semibold text-[#7A1E22]">
                  {mode === 'pickup' ? 'Pickup details' : 'Delivery details'}
                </h3>

                {mode === 'pickup' && (
                  <div>
                    <label
                      htmlFor="pickup-branch"
                      className="block text-xs font-medium text-[#3D181A]/80 mb-1"
                    >
                      Location
                    </label>
                    <select
                      id="pickup-branch"
                      value={branchId}
                      onChange={(e) => setBranchId(e.target.value)}
                      className="w-full rounded-xl border border-[#7A1E22]/20 bg-[#FFF4F0]/60 px-3 py-2 text-sm text-[#3D181A] focus:border-[#7A1E22] focus:outline-none focus:ring-2 focus:ring-[#F2C4C4]"
                    >
                      {LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {loc.name} — {loc.hours}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-medium text-[#3D181A]/80 mb-1"
                  >
                    Your name
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Salma Benali"
                    className="w-full rounded-xl border border-[#7A1E22]/20 bg-[#FFF4F0]/60 px-3 py-2 text-sm text-[#3D181A] placeholder:text-[#3D181A]/40 focus:border-[#7A1E22] focus:outline-none focus:ring-2 focus:ring-[#F2C4C4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-xs font-medium text-[#3D181A]/80 mb-1"
                  >
                    Phone (optional)
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="06 00 00 00 00"
                    className="w-full rounded-xl border border-[#7A1E22]/20 bg-[#FFF4F0]/60 px-3 py-2 text-sm text-[#3D181A] placeholder:text-[#3D181A]/40 focus:border-[#7A1E22] focus:outline-none focus:ring-2 focus:ring-[#F2C4C4]"
                  />
                </div>

                {mode === 'delivery' && (
                  <div>
                    <label
                      htmlFor="delivery-address"
                      className="block text-xs font-medium text-[#3D181A]/80 mb-1"
                    >
                      Casablanca address
                    </label>
                    <input
                      id="delivery-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street, neighborhood, building..."
                      className="w-full rounded-xl border border-[#7A1E22]/20 bg-[#FFF4F0]/60 px-3 py-2 text-sm text-[#3D181A] placeholder:text-[#3D181A]/40 focus:border-[#7A1E22] focus:outline-none focus:ring-2 focus:ring-[#F2C4C4]"
                    />
                  </div>
                )}

                {formError && (
                  <p className="text-xs font-medium text-[#7A1E22]" role="alert">
                    {formError}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Footer totals & action */}
        <div className="border-t border-[#7A1E22]/12 bg-white px-5 py-4">
          {confirmation ? (
            <button
              type="button"
              onClick={handleStartNewOrder}
              className="w-full rounded-full bg-[#7A1E22] py-3 text-sm font-semibold text-[#FFF4F0] hover:bg-[#5C1418] active:scale-[0.99] transition-all cursor-pointer"
            >
              Done — back to SweetSpot
            </button>
          ) : (
            entries.length > 0 && (
              <div className="space-y-3">
                <div className="space-y-1 text-sm">
                  <div className="flex items-center justify-between text-[#3D181A]/80">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium">{subtotal} MAD</span>
                  </div>
                  <div className="flex items-center justify-between text-[#3D181A]/80">
                    <span>
                      {mode === 'delivery' ? 'Delivery fee' : 'Pickup fee'}
                    </span>
                    <span className="tabular-nums font-medium">
                      {deliveryFee > 0 ? `${deliveryFee} MAD` : 'Free'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1.5 font-display text-lg font-bold text-[#7A1E22]">
                    <span>Total</span>
                    <span className="tabular-nums">{total} MAD</span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="sweetspot-checkout-form"
                  className="w-full rounded-full bg-[#7A1E22] py-3 text-sm font-semibold text-[#FFF4F0] hover:bg-[#5C1418] active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C4C4]"
                >
                  Confirm {mode === 'pickup' ? 'pickup' : 'delivery'} order ·{' '}
                  <span className="tabular-nums">{total} MAD</span>
                </button>
              </div>
            )
          )}
        </div>
      </aside>
    </div>
  );
}
