import { useEffect } from "react";
import CouponTopNav from "../components/CouponTopNav";
import CouponGrid from "../components/CouponGrid";
import BenefitNotice from "../components/BenefitNotice";
import { departmentCoupons } from "../data/couponData";
import {
  LUXURY_PAYBACK_LINES,
  PAYBACK_2_EXCEPTIONS,
} from "../data/benefitCopy";

export default function DepartmentPage() {
  useEffect(() => {
    document.title = "백화점 쿠폰";
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <CouponTopNav />
      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-2 text-2xl font-bold">백화점 쿠폰</h1>
        <p className="mb-2 text-sm text-gray-600 break-keep">
          다이마루·마쓰자카야·킨테츠 백화점 · 2% 페이백 + 쿠폰
        </p>
        <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900 break-keep">
          <p>예외: {PAYBACK_2_EXCEPTIONS}</p>
          {LUXURY_PAYBACK_LINES.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="mb-6">
          <BenefitNotice compact />
        </div>
        <CouponGrid brands={departmentCoupons} />
      </main>
    </div>
  );
}
