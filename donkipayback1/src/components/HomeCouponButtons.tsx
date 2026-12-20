import { Link } from "react-router-dom";
import { Ticket } from "lucide-react";
import { DONKI_COUPON_URL } from "../data/benefitCopy";

const groupButtonClass =
  "inline-flex items-center justify-center rounded-xl border border-blue-200 bg-white px-3 py-3 text-sm font-bold text-blue-700 shadow-sm transition-all hover:bg-blue-50 active:scale-[0.98]";

export default function HomeCouponButtons() {
  return (
    <section
      className="border-b border-blue-100 bg-blue-50 px-4 py-4 sm:px-5 sm:py-5"
      aria-label="쿠폰 바로가기"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        <Link
          to="/coupons"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 text-base font-extrabold text-white shadow-md transition-all hover:bg-blue-700 active:scale-[0.98] sm:text-lg"
        >
          <Ticket className="h-5 w-5" />
          전체 쿠폰 바로 보기
        </Link>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <a
            href={DONKI_COUPON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={groupButtonClass}
          >
            돈키호테 직링크
          </a>
          <Link to="/drugstore" className={groupButtonClass}>
            드럭스토어
          </Link>
          <Link to="/electronics" className={groupButtonClass}>
            가전
          </Link>
          <Link to="/department" className={groupButtonClass}>
            백화점
          </Link>
        </div>
      </div>
    </section>
  );
}
