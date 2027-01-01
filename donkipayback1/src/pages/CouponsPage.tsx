import { useEffect, useMemo, useRef, useState } from "react";
import {
  Building2,
  MonitorSmartphone,
  Pill,
  Ticket,
  X,
} from "lucide-react";
import CouponImage from "../components/CouponImage";
import {
  BUSINESS_ADDRESS,
  BUSINESS_CEO,
  BUSINESS_CUSTOMER_CENTER,
  BUSINESS_NAME,
  BUSINESS_REG_NO,
  COUPON_ONLY_PAYBACK_NOTE,
  DONKI_COUPON_URL,
  KAKAO_SUPPORT_HOURS,
  RECEIPT_CONFIRM_COPY,
} from "../data/benefitCopy";
import {
  couponCategories,
  DUTY_FREE_PAGE_NOTICE,
  getCouponCategory,
  KAKAO_PAYBACK_URL,
  PAYBACK_SUMMARY,
  type BarcodeFocus,
  type CouponCategory,
  type CouponCategoryId,
  type CouponStore,
} from "../data/couponCatalog";

const categoryIcons = {
  drugstore: Pill,
  electronics: MonitorSmartphone,
  department: Building2,
} as const;

function focusClass(focus: BarcodeFocus) {
  if (focus === "top") return "object-top";
  if (focus === "bottom") return "object-bottom";
  if (focus === "middle") return "object-center";
  return "object-contain";
}

function BrandHeader({
  onClose,
}: {
  onClose?: () => void;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto flex h-12 max-w-[480px] items-center justify-between px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FACC15] text-[15px] font-extrabold text-[#111827]"
            aria-hidden="true"
          >
            D
          </span>
          <span className="truncate text-[16px] font-extrabold tracking-[-0.03em] text-[#111827]">
            돈키페이백 앤 쿠폰
          </span>
        </div>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-[16px] font-bold text-[#111827]"
          >
            닫기
          </button>
        ) : null}
      </div>
    </header>
  );
}

function BarcodeModal({
  store,
  onClose,
}: {
  store: CouponStore;
  onClose: () => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const timers = [50, 250, 700].map((delay) =>
      window.setTimeout(scrollToBarcode, delay),
    );
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [onClose, store.barcodeFocus, store.id]);

  const scrollToBarcode = () => {
    const scroller = scrollerRef.current;
    const image = imageRef.current;
    if (!scroller || !image) return;
    requestAnimationFrame(() => {
      if (store.barcodeFocus === "bottom") {
        scroller.scrollTop = scroller.scrollHeight;
      } else if (store.barcodeFocus === "middle") {
        scroller.scrollTop = Math.max(
          0,
          (image.clientHeight - scroller.clientHeight) / 2,
        );
      } else {
        scroller.scrollTop = 0;
      }
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-white"
      role="dialog"
      aria-modal="true"
      aria-label={`${store.name} 바코드 크게 보기`}
    >
      <div className="flex items-center justify-end px-4 py-3">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[16px] font-bold text-[#111827]"
        >
          <X className="h-5 w-5" />
          닫기
        </button>
      </div>
      <div
        ref={scrollerRef}
        className="min-h-0 flex-1 overflow-auto bg-white px-1 pb-1"
      >
        <CouponImage
          key={`${store.id}-${store.couponImages[0]}`}
          imgRef={imageRef}
          src={store.couponImages[0]}
          alt={`${store.name} 쿠폰 바코드`}
          className="mx-auto block h-auto w-full max-w-[720px] bg-white"
          onLoad={scrollToBarcode}
        />
      </div>
      <p className="px-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-center text-[16px] font-medium leading-relaxed text-[#111827] break-keep">
        💡 계산대에서 화면 밝기를 최대로 높여 보여주세요.
      </p>
    </div>
  );
}

function StoreCouponView({
  category,
  store,
  onSelectStore,
  onClose,
  onEnlarge,
}: {
  category: CouponCategory;
  store: CouponStore;
  onSelectStore: (storeId: string) => void;
  onClose: () => void;
  onEnlarge: () => void;
}) {
  const extraImages = store.couponImages.slice(1);
  const imageKey = `${store.id}-${store.couponImages[0]}`;
  const [readyKey, setReadyKey] = useState<string | null>(null);
  const primaryReady = readyKey === imageKey;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827]">
      <BrandHeader onClose={onClose} />
      <main className="mx-auto max-w-[480px] px-4 pb-10 pt-4">
        <h1 className="text-[24px] font-extrabold tracking-[-0.03em] text-[#111827]">
          계산 전에 보여주세요
        </h1>
        <p className="mt-1 text-[16px] font-medium text-[#1F2937]">
          {category.name} / {store.name}
        </p>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
          {category.stores.map((item) => {
            const selected = item.id === store.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectStore(item.id)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-[15px] font-bold ${
                  selected
                    ? `${category.accent.header} text-white`
                    : "border border-[#D1D5DB] bg-white text-[#111827]"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <section
          className={`mt-4 rounded-2xl ${category.accent.header} px-4 py-4 text-white`}
        >
          <h2 className="text-[22px] font-extrabold tracking-[-0.03em]">
            {store.name}
          </h2>
          <p className="mt-1 text-[16px] font-bold leading-snug text-white break-keep">
            {store.headerSubtitle}
          </p>
        </section>

        <section className="mt-3 rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-sm">
          {store.codeOnlyNote ? (
            <p className="mb-3 text-[16px] font-medium leading-relaxed text-[#111827] break-keep">
              {store.codeOnlyNote}
            </p>
          ) : null}
          <div
            className={`overflow-hidden rounded-xl bg-white ${
              store.barcodeFocus === "full" ? "" : "h-[240px]"
            }`}
          >
            <CouponImage
              key={`${store.id}-${store.couponImages[0]}`}
              src={store.couponImages[0]}
              alt={`${store.name} 쿠폰`}
              wrapperClassName="h-full w-full"
              className={`w-full bg-white ${
                store.barcodeFocus === "full"
                  ? "h-auto object-contain"
                  : `h-full object-cover ${focusClass(store.barcodeFocus)}`
              }`}
              onLoad={() => setReadyKey(imageKey)}
            />
          </div>
          <button
            type="button"
            onClick={onEnlarge}
            disabled={!primaryReady}
            className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-[#0F172A] px-4 py-3.5 text-[17px] font-extrabold text-white disabled:cursor-not-allowed disabled:bg-[#94A3B8]"
          >
            {primaryReady ? store.enlargeLabel : "쿠폰 이미지를 불러오는 중…"}
          </button>
          <p className="mt-2 text-center text-[16px] font-medium text-[#111827] break-keep">
            {store.caption}
          </p>
        </section>

        {extraImages.length > 0 ? (
          <section className="mt-3 space-y-3">
            {extraImages.map((src, index) => (
              <CouponImage
                key={`${store.id}-${src}`}
                src={src}
                alt={`${store.name} 쿠폰 안내 ${index + 2}`}
                className="h-auto w-full rounded-2xl border border-[#E5E7EB] bg-white"
              />
            ))}
          </section>
        ) : null}

        <section className="mt-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
          <h3 className="text-[18px] font-extrabold text-[#111827]">이용 조건</h3>
          <ul className="mt-3 space-y-2">
            {store.conditions.map((condition) => (
              <li
                key={condition}
                className="text-[16px] font-medium leading-relaxed text-[#111827] break-keep"
              >
                {condition}
              </li>
            ))}
          </ul>
        </section>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-[#D1D5DB] bg-white px-4 py-3.5 text-[17px] font-extrabold text-[#111827]"
        >
          다른 매장 쿠폰 보기
        </button>
        {store.paybackEligible ? (
          <>
            <a
              href={KAKAO_PAYBACK_URL}
              className="mt-3 block text-center text-[16px] font-bold text-[#1D4ED8] underline underline-offset-2"
            >
              페이백 신청은 결제 후 카카오톡에서
            </a>
            <p className="mt-2 text-center text-[14px] font-medium leading-relaxed text-[#1F2937] break-keep">
              {RECEIPT_CONFIRM_COPY}
            </p>
            <p className="mt-2 text-center text-[13px] font-bold text-[#374151] break-keep">
              {KAKAO_SUPPORT_HOURS}
            </p>
          </>
        ) : (
          <p className="mt-3 text-center text-[16px] font-extrabold text-[#111827] break-keep">
            {COUPON_ONLY_PAYBACK_NOTE}
          </p>
        )}
      </main>
    </div>
  );
}

export default function CouponsPage() {
  const [categoryId, setCategoryId] = useState<CouponCategoryId | null>(null);
  const [storeId, setStoreId] = useState<string | null>(null);
  const [enlarged, setEnlarged] = useState(false);

  const category = useMemo(
    () => getCouponCategory(categoryId),
    [categoryId],
  );
  const store =
    category?.stores.find((item) => item.id === storeId) ??
    category?.stores[0] ??
    null;

  useEffect(() => {
    document.title = "일본 쇼핑 쿠폰";
    const applyHash = () => {
      const hashed = getCouponCategory(window.location.hash.replace("#", ""));
      if (hashed) {
        setCategoryId(hashed.id);
        setStoreId(hashed.stores[0].id);
        setEnlarged(false);
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const openCategory = (id: CouponCategoryId) => {
    const next = getCouponCategory(id);
    if (!next) return;
    setCategoryId(next.id);
    setStoreId(next.stores[0].id);
    setEnlarged(false);
    window.history.replaceState(null, "", `#${next.id}`);
    window.scrollTo(0, 0);
  };

  const closeCategory = () => {
    setCategoryId(null);
    setStoreId(null);
    setEnlarged(false);
    window.history.replaceState(null, "", "/coupons");
    window.scrollTo(0, 0);
  };

  if (category && store) {
    return (
      <>
        <StoreCouponView
          key={store.id}
          category={category}
          store={store}
          onSelectStore={(id) => {
            setStoreId(id);
            setEnlarged(false);
            window.scrollTo(0, 0);
          }}
          onClose={closeCategory}
          onEnlarge={() => setEnlarged(true)}
        />
        {enlarged ? (
          <BarcodeModal
            key={store.id}
            store={store}
            onClose={() => setEnlarged(false)}
          />
        ) : null}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827]">
      <BrandHeader />
      <main className="mx-auto max-w-[480px] px-4 pb-8 pt-3">
        <h1 className="text-[26px] font-extrabold tracking-[-0.03em] text-[#111827]">
          일본 쇼핑 쿠폰
        </h1>
        <p className="mt-1 text-[16px] font-medium text-[#1F2937]">
          계산 전에 휴대폰으로 보여주세요.
        </p>

        <section className="mt-3 rounded-3xl bg-[#FDE047] p-3.5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-[24px] font-extrabold tracking-[-0.03em] text-[#111827]">
                돈키호테
              </h2>
              <p className="mt-1 text-[16px] font-bold leading-snug text-[#111827] break-keep">
                계산대 즉시 할인 · 세금 포함 11,000엔↑ 5% · 33,000엔↑ 7%
              </p>
              <p className="mt-1 text-[16px] font-bold text-[#111827]">
                별도 페이백 없음
              </p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FACC15] text-[#111827]">
              <Ticket className="h-7 w-7" />
            </div>
          </div>
          <a
            href={DONKI_COUPON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-[#0F172A] px-4 py-3 text-[17px] font-extrabold text-white"
          >
            공식 쿠폰 열기
          </a>
          <p className="mt-2 text-center text-[15px] font-semibold leading-snug text-[#111827] break-keep">
            버튼을 누르면 돈키호테 외부 공식 페이지로 이동합니다. 실시간 바코드는 그 페이지에서 확인하세요.
          </p>
        </section>

        <section className="mt-4">
          <h2 className="mb-2 text-[18px] font-extrabold text-[#111827]">
            다른 매장 쿠폰
          </h2>
          <div className="space-y-2">
            {couponCategories.map((item) => {
              const Icon = categoryIcons[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openCategory(item.id)}
                  className="flex w-full items-start gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-3.5 py-3 text-left shadow-sm"
                >
                  <span
                    className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${item.accent.badge}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-[17px] font-extrabold text-[#111827]">
                        {item.name}
                      </span>
                      {item.tileBenefits ? null : (
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[13px] font-extrabold ${item.accent.pillBg} ${item.accent.pillText}`}
                        >
                          {item.pill}
                        </span>
                      )}
                    </span>
                    {item.tileBenefits ? (
                      <span className="mt-0.5 flex flex-col gap-0.5">
                        {item.tileBenefits.map((benefit, index) => (
                          <span key={benefit}>
                            <span
                              className={`block text-[16px] font-extrabold leading-[1.5] break-keep ${item.accent.pillText}`}
                            >
                              {benefit}
                            </span>
                            {index === 0 && item.tileNote ? (
                              <span className="mt-0.5 block text-[16px] font-bold leading-[1.5] text-[#111827] break-keep">
                                {item.tileNote}
                              </span>
                            ) : null}
                          </span>
                        ))}
                      </span>
                    ) : (
                      <span className="mt-0.5 block text-[16px] font-bold leading-[1.5] text-[#111827] break-keep">
                        {item.storesLabel}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="mt-4">
          <a
            href={KAKAO_PAYBACK_URL}
            className="inline-flex w-full items-center justify-center rounded-xl bg-[#0F172A] px-4 py-3 text-[17px] font-extrabold text-white"
          >
            영수증 보내고 페이백 신청
          </a>
          <p className="mt-2 text-[15px] font-medium leading-snug text-[#1F2937] break-keep">
            {PAYBACK_SUMMARY}
          </p>
          <p className="mt-2 text-[14px] font-medium leading-relaxed text-[#1F2937] break-keep">
            {RECEIPT_CONFIRM_COPY}
          </p>
          <p className="mt-2 text-[13px] font-bold text-[#374151] break-keep">
            {KAKAO_SUPPORT_HOURS}
          </p>
        </section>

        <p className="mt-4 text-[14px] font-medium leading-relaxed text-[#1F2937] break-keep">
          {DUTY_FREE_PAGE_NOTICE}
        </p>

        <footer className="mt-6 border-t border-[#D1D5DB] pt-4 text-[16px] font-semibold leading-[1.5] text-[#111827] break-keep">
          <p className="text-[16px] font-extrabold text-[#111827]">사업자 정보</p>
          <p className="mt-1.5">{BUSINESS_NAME}</p>
          <p>{BUSINESS_CEO}</p>
          <p>{BUSINESS_REG_NO}</p>
          <p>{BUSINESS_ADDRESS}</p>
          <p>{BUSINESS_CUSTOMER_CENTER} / 카카오톡 채널</p>
          <p>{KAKAO_SUPPORT_HOURS}</p>
        </footer>
      </main>
    </div>
  );
}
