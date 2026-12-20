import { useEffect } from "react";
import CouponTopNav from "../components/CouponTopNav";
import CouponGrid from "../components/CouponGrid";
import BenefitNotice from "../components/BenefitNotice";
import { drugstoreCoupons } from "../data/couponData";

export default function DrugstorePage() {
  useEffect(() => {
    document.title = "드럭스토어 쿠폰";
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <CouponTopNav />
      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-2 text-2xl font-bold">드럭스토어 쿠폰</h1>
        <p className="mb-6 text-sm text-gray-600 break-keep">
          고쿠민·선드럭·코스모스·스기 · 5% 페이백 + 쿠폰
        </p>
        <div className="mb-6">
          <BenefitNotice compact />
        </div>
        <CouponGrid brands={drugstoreCoupons} />
      </main>
    </div>
  );
}
