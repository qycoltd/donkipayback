import { CouponBrand } from "../data/couponData";
import { LEGACY_TAX_FREE_NOTE } from "../data/benefitCopy";

interface Props {
  brand: CouponBrand;
}

export default function CouponCard({ brand }: Props) {
  return (
    <article className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center p-4">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:h-24 sm:w-24">
          <img
            src={brand.squareImage}
            alt={brand.name}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="ml-4 flex-1 text-left">
          <h3 className="text-lg font-bold text-gray-900">{brand.name} 쿠폰</h3>
          <p className="mt-1 text-sm text-gray-500">계산 전에 바코드를 보여 주세요</p>
        </div>
      </div>

      <div className="flex flex-col items-center border-t border-gray-200 bg-gray-50 p-4">
        {brand.legacyTaxFreeWording && (
          <p className="mb-3 w-full max-w-md rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900 break-keep">
            {LEGACY_TAX_FREE_NOTE}
          </p>
        )}
        {brand.storePaymentLogoNote && (
          <p className="mb-3 w-full max-w-md rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs leading-relaxed text-gray-600 break-keep">
            페이백은 카카오페이로만 지급합니다. 쿠폰 이미지의 결제 수단 안내는 매장 결제용입니다.
          </p>
        )}
        <div className="flex w-full max-w-md flex-col gap-2">
          {brand.couponImages.map((imgSrc, index) => (
            <img
              key={index}
              src={imgSrc}
              alt={`${brand.name} 쿠폰 바코드 ${index + 1}`}
              className="h-auto w-full rounded-lg shadow-sm"
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
      </div>
    </article>
  );
}
