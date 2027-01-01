import {
  BENEFIT_STANDARD_DATE,
  COUPON_CHECKOUT_NOTE,
  COUPON_ONLY_NOTE,
  COUPON_ONLY_STORES,
  DONKI_COUPON_CONDITIONS,
  DUTY_FREE_COPY,
  LUXURY_PAYBACK_LINES,
  PAYBACK_2_EXCEPTIONS,
  PAYBACK_2_STORES,
  PAYBACK_5_CONDITIONS,
  PAYBACK_5_STORES,
  PAYOUT_COPY,
} from "../data/benefitCopy";

export default function BenefitNotice({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={`rounded-2xl border border-blue-100 bg-blue-50/70 ${compact ? "p-4" : "p-5 sm:p-6"}`}
      aria-label={`매장별 혜택 ${BENEFIT_STANDARD_DATE}`}
    >
      <p className="text-xs font-extrabold tracking-wide text-blue-700">
        매장별 혜택 · {BENEFIT_STANDARD_DATE}
      </p>
      <ul className="mt-3 space-y-3 text-sm leading-relaxed text-gray-700 break-keep">
        <li>
          <strong className="text-gray-900">5% 페이백 + 쿠폰</strong>
          <span className="block">{PAYBACK_5_STORES}</span>
          <span className="block text-gray-600">{PAYBACK_5_CONDITIONS}</span>
        </li>
        <li>
          <strong className="text-gray-900">2% 페이백 + 쿠폰</strong>
          <span className="block">{PAYBACK_2_STORES}</span>
          <span className="block text-amber-800 font-medium">
            예외: {PAYBACK_2_EXCEPTIONS}
          </span>
          {LUXURY_PAYBACK_LINES.map((line) => (
            <span key={line} className="block text-amber-800 font-medium">
              {line}
            </span>
          ))}
        </li>
        <li>
          <strong className="text-gray-900">{COUPON_ONLY_NOTE}</strong>
          <span className="block">
            {COUPON_ONLY_STORES} · 돈키호테 {DONKI_COUPON_CONDITIONS}
          </span>
        </li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-gray-600 break-keep">
        {DUTY_FREE_COPY} {COUPON_CHECKOUT_NOTE} 페이백은 {PAYOUT_COPY}.
      </p>
    </section>
  );
}
