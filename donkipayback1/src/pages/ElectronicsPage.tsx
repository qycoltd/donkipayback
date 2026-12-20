import { useEffect } from "react";
import CouponTopNav from "../components/CouponTopNav";
import CouponGrid from "../components/CouponGrid";
import BenefitNotice from "../components/BenefitNotice";
import { electronicsCoupons } from "../data/couponData";

export default function ElectronicsPage() {
  useEffect(() => {
    document.title = "가전 쿠폰";
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <CouponTopNav />
      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-2 text-2xl font-bold">가전 쿠폰</h1>
        <p className="mb-6 text-sm text-gray-600 break-keep">
          에디온 5% 페이백 + 쿠폰 · 빅카메라 쿠폰 즉시 할인 전용
        </p>
        <div className="mb-6">
          <BenefitNotice compact />
        </div>
        <CouponGrid brands={electronicsCoupons} />
      </main>
    </div>
  );
}
