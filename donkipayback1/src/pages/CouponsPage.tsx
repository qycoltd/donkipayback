import { useEffect } from "react";
import CouponTopNav from "../components/CouponTopNav";
import CouponGrid from "../components/CouponGrid";
import BenefitNotice from "../components/BenefitNotice";
import {
  departmentCoupons,
  drugstoreCoupons,
  electronicsCoupons,
} from "../data/couponData";
import {
  COUPON_ONLY_NOTE,
  DONKI_COUPON_CONDITIONS,
  DONKI_COUPON_URL,
  LEGACY_TAX_FREE_NOTE,
  PAYBACK_2_EXCEPTIONS,
} from "../data/benefitCopy";

export default function CouponsPage() {
  useEffect(() => {
    document.title = "전체 쿠폰 바로 보기";
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <CouponTopNav />
      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-2 text-2xl font-bold">전체 쿠폰 바로 보기</h1>
        <p className="mb-6 text-sm leading-relaxed text-gray-600 break-keep">
          돈키호테, 드럭스토어, 가전, 백화점 쿠폰을 한 페이지에서 바로 확인할 수 있습니다.
        </p>

        <div className="mb-8">
          <BenefitNotice compact />
        </div>

        <section id="donki" className="scroll-mt-16 mb-10">
          <h2 className="mb-2 text-xl font-bold">1. 돈키호테</h2>
          <p className="mb-4 text-sm leading-relaxed text-gray-600 break-keep">
            {COUPON_ONLY_NOTE}. {DONKI_COUPON_CONDITIONS}. 공식 쿠폰 페이지에서 최신 바코드를 확인해 주세요.
          </p>
          <a
            href={DONKI_COUPON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-4 inline-flex w-full items-center justify-center rounded-2xl bg-blue-600 px-5 py-4 text-base font-bold text-white shadow-sm transition-all hover:bg-blue-700"
          >
            돈키호테 쿠폰 바로 열기
          </a>
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900 break-keep">
            {LEGACY_TAX_FREE_NOTE} 돈키호테 쿠폰 조건은 세금 포함 금액 기준입니다.
          </p>
        </section>

        <section id="drugstore" className="scroll-mt-16 mb-10">
          <h2 className="mb-2 text-xl font-bold">2. 드럭스토어</h2>
          <p className="mb-4 text-sm text-gray-600 break-keep">
            고쿠민·선드럭·코스모스·스기 · 5% 페이백 + 쿠폰
          </p>
          <CouponGrid brands={drugstoreCoupons} />
        </section>

        <section id="electronics" className="scroll-mt-16 mb-10">
          <h2 className="mb-2 text-xl font-bold">3. 가전</h2>
          <p className="mb-4 text-sm text-gray-600 break-keep">
            에디온은 5% 페이백 + 쿠폰, 빅카메라는 쿠폰 즉시 할인 전용입니다.
          </p>
          <CouponGrid brands={electronicsCoupons} />
        </section>

        <section id="department" className="scroll-mt-16 mb-4">
          <h2 className="mb-2 text-xl font-bold">4. 백화점</h2>
          <p className="mb-2 text-sm text-gray-600 break-keep">
            다이마루·마쓰자카야·킨테츠 백화점 · 2% 페이백 + 쿠폰
          </p>
          <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900 break-keep">
            예외: {PAYBACK_2_EXCEPTIONS}
          </p>
          <CouponGrid brands={departmentCoupons} />
        </section>
      </main>
    </div>
  );
}
