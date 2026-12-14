import React, { useEffect, useState } from 'react';
import { Check, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/defaults';
import { ORDER_STATUS_STEPS, type BouquetOrder } from '../types/store';

interface OrderTrackerSectionProps {
  prefillOrder?: { orderCode: string; contactNumber: string } | null;
}

export function OrderTrackerSection({
  prefillOrder,
}: OrderTrackerSectionProps) {
  const { lookupOrder, lastOrderRef } = useStore();
  const [orderCode, setOrderCode] = useState('');
  const [phone, setPhone] = useState('');
  const [result, setResult] = useState<BouquetOrder | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (prefillOrder) {
      setOrderCode(prefillOrder.orderCode);
      setPhone(prefillOrder.contactNumber);
      const found = lookupOrder(
        prefillOrder.orderCode,
        prefillOrder.contactNumber
      );
      setResult(found);
      setNotFound(!found);
      setErrorMsg('');
    }
  }, [prefillOrder, lookupOrder]);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setNotFound(false);

    const cleanCode = orderCode.trim().toUpperCase();
    const digits = phone.replace(/\D/g, '');
    if (!cleanCode || digits.length < 8) {
      setResult(null);
      setErrorMsg(
        'Enter both your Order ID (e.g. FIB-XXXXXX) and the phone number submitted with your order.'
      );
      return;
    }

    const found = lookupOrder(cleanCode, phone);
    if (found) {
      setResult(found);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  const activeStepIndex = result
    ? ORDER_STATUS_STEPS.indexOf(result.status)
    : -1;

  return (
    <section
      id="track-order"
      className="py-16 sm:py-20 bg-[#E4EDDA] border-b border-[#233E33]/12"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-medium text-[#9E4D5D] mb-2">
            Order Tracking
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-[#233E33]"
            style={{ textWrap: 'balance' }}
          >
            Track Your Verified Order
          </h2>
          <p className="text-sm text-[#4E5A4F] mt-2 max-w-2xl leading-relaxed">
            For your privacy, order details are only displayed when both your
            unique Order ID and the phone number used on your order match.
          </p>
        </div>

        <form
          onSubmit={handleTrack}
          className="bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 sm:p-8 boutique-shadow space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-5">
              <label
                htmlFor="track-order-code"
                className="block text-xs font-semibold text-[#233E33] mb-1.5"
              >
                Order ID
              </label>
              <input
                id="track-order-code"
                type="text"
                value={orderCode}
                onChange={(e) => setOrderCode(e.target.value.toUpperCase())}
                placeholder="FIB-XXXXXX"
                className="w-full px-3.5 py-2.5 text-sm font-mono-tabular bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
              />
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="track-order-phone"
                className="block text-xs font-semibold text-[#233E33] mb-1.5"
              >
                Phone Number
              </label>
              <input
                id="track-order-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 text-sm font-mono-tabular bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
              />
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                Check Status
              </button>
            </div>
          </div>

          {lastOrderRef && !result && (
            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-[#4E5A4F]">
              <span>Recent order in this browser:</span>
              <button
                type="button"
                onClick={() => {
                  setOrderCode(lastOrderRef.orderCode);
                  setPhone(lastOrderRef.contactNumber);
                  const found = lookupOrder(
                    lastOrderRef.orderCode,
                    lastOrderRef.contactNumber
                  );
                  setResult(found);
                  setNotFound(!found);
                  setErrorMsg('');
                }}
                className="font-mono-tabular font-semibold text-[#233E33] underline underline-offset-4 hover:text-[#9E4D5D] cursor-pointer"
              >
                Load {lastOrderRef.orderCode}
              </button>
            </div>
          )}

          {errorMsg && (
            <p role="alert" className="text-xs font-semibold text-[#9E2A3B]">
              {errorMsg}
            </p>
          )}

          {notFound && (
            <p
              role="status"
              className="text-sm text-[#4E5A4F] pt-3 border-t border-[#233E33]/12"
            >
              No matching order found for{' '}
              <span className="font-mono-tabular font-semibold text-[#233E33]">
                {orderCode}
              </span>
              . Please double-check your Order ID and phone number.
            </p>
          )}

          {result && (
            <div className="mt-6 pt-6 border-t border-[#233E33]/14 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs text-[#4E5A4F]">Verified Order</p>
                  <h3 className="font-mono-tabular text-xl font-bold text-[#233E33]">
                    {result.orderCode}
                  </h3>
                </div>
                <p className="text-sm font-semibold text-[#9E4D5D]">
                  Current Stage: {result.status}
                </p>
              </div>

              {/* 5-Stage Progress Steps */}
              <ol className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {ORDER_STATUS_STEPS.map((step, idx) => {
                  const completed = idx <= activeStepIndex;
                  const current = idx === activeStepIndex;
                  return (
                    <li
                      key={step}
                      className={`p-3 rounded-xl border text-xs transition-colors ${
                        current
                          ? 'bg-[#233E33] text-[#EEF4E7] border-[#233E33]'
                          : completed
                            ? 'bg-[#E4EDDA] text-[#233E33] border-[#233E33]/25'
                            : 'bg-[#EEF4E7] text-[#4E5A4F] border-[#233E33]/12'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono-tabular text-[11px] opacity-80">
                          0{idx + 1}
                        </span>
                        {completed && (
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <p className="font-semibold leading-snug">{step}</p>
                    </li>
                  );
                })}
              </ol>

              <dl className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 border-t border-[#233E33]/12 text-xs sm:text-sm">
                <div>
                  <dt className="text-[#4E5A4F]">Bouquet</dt>
                  <dd className="font-semibold text-[#233E33] mt-0.5">
                    {result.productTitle} × {result.quantity}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4E5A4F]">Customisation</dt>
                  <dd className="text-[#242B24] mt-0.5">
                    {result.ribbonColour} · {result.wrapPreference}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4E5A4F]">Preferred Date</dt>
                  <dd className="font-mono-tabular font-semibold text-[#242B24] mt-0.5">
                    {result.preferredDate || 'To be confirmed'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4E5A4F]">Subtotal</dt>
                  <dd className="font-mono-tabular font-semibold text-[#233E33] mt-0.5">
                    {result.priceOnRequest || result.estimatedTotal === null
                      ? 'Price on Request'
                      : formatINR(result.estimatedTotal)}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
