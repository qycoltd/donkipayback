import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DONKI_COUPON_URL } from "../data/benefitCopy";
import {
  copyCouponUrl,
  isKakaoTalkBrowser,
  kakaoExternalOpenUrl,
} from "../lib/copyCouponUrl";

const PAGE_TITLE = "돈키호테 쿠폰 링크 복사 | 돈키페이백";
const PAGE_DESCRIPTION =
  "돈키호테 공식 제휴 쿠폰 링크를 복사하거나 사파리·크롬으로 열어, 결제 전에 직원에게 보여 주세요.";

const COPY_IDLE_LABEL = "돈키호테 쿠폰 링크 복사하기";
const COPY_DONE_LABEL = "✅ 복사 완료! 사파리·크롬에 붙여넣으세요";

type CopyStatus = "idle" | "copied" | "failed";

const STEPS = [
  "위 버튼으로 전용 쿠폰 링크 복사",
  "사파리·크롬·시크릿 탭 등 다른 브라우저 열기",
  "주소창에 붙여넣어 결제 전 직원에게 제시",
] as const;

function selectAll(field: HTMLTextAreaElement) {
  field.focus();
  field.select();
  field.setSelectionRange(0, field.value.length);
}

export default function DonkiCopyPage() {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const fallbackRef = useRef<HTMLTextAreaElement>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const restoreTitle = root.dataset.defaultTitle || document.title;
    const restoreDescription =
      root.dataset.defaultDescription ?? meta?.getAttribute("content") ?? "";

    document.title = PAGE_TITLE;
    meta?.setAttribute("content", PAGE_DESCRIPTION);

    return () => {
      document.title = restoreTitle;
      meta?.setAttribute("content", restoreDescription);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const copied = await copyCouponUrl(DONKI_COUPON_URL);
    if (copied) {
      setCopyStatus("copied");
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopyStatus("idle");
      }, 4000);
      return;
    }

    setCopyStatus("failed");
    if (fallbackRef.current) {
      selectAll(fallbackRef.current);
    }
  };

  const handleOpenExternal = () => {
    if (isKakaoTalkBrowser()) {
      window.location.href = kakaoExternalOpenUrl(DONKI_COUPON_URL);
      return;
    }

    window.open(DONKI_COUPON_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-white text-[#111827] antialiased sm:bg-[#e8edf3]">
      <div className="mx-auto min-h-screen w-full max-w-[480px] bg-white sm:shadow-[0_0_40px_rgba(15,23,42,0.06)]">
        <header className="flex items-center gap-2 border-b border-[#f3f4f6] px-5 pb-2.5 pt-[18px]">
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FACC15] text-[13px] font-extrabold text-[#111827]"
            aria-hidden="true"
          >
            D
          </div>
          <div className="min-w-0 leading-tight">
            <div className="text-base font-extrabold tracking-[-0.03em]">돈키페이백</div>
            <p className="text-[11px] font-medium text-[#6b7280]">
              돈키호테 공식 제휴 쿠폰
            </p>
          </div>
        </header>

        <main className="px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-4">
          <h1 className="text-[22px] font-extrabold leading-[1.3] tracking-[-0.04em] break-keep">
            쿠폰이 안 열릴 때
          </h1>
          <p className="mt-2 text-[13.5px] font-medium leading-[1.55] text-[#374151] break-keep">
            사용 버튼을 누르면 현재 브라우저에서 약 1주일간 다시 열리지 않습니다.
            결제 전 실수로 눌렀을 때만 다른 브라우저로 열어 주세요.
          </p>

          <button
            type="button"
            onClick={() => {
              void handleCopy();
            }}
            data-testid="donki-copy-button"
            className="mt-4 flex min-h-[64px] w-full items-center justify-center rounded-2xl bg-[#FACC15] px-4 py-4 text-center text-[18px] font-extrabold leading-snug tracking-[-0.03em] text-[#111827] shadow-[0_8px_24px_rgba(250,204,21,0.35)] break-keep transition-transform active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827]"
          >
            {copyStatus === "copied" ? COPY_DONE_LABEL : COPY_IDLE_LABEL}
          </button>

          {copyStatus === "copied" ? (
            <p
              role="status"
              data-testid="donki-copy-toast"
              className="mt-2 rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] px-3 py-2 text-center text-[13px] font-bold text-[#166534] break-keep"
            >
              링크가 복사되었습니다. 사파리·크롬 주소창에 붙여넣으세요.
            </p>
          ) : null}

          {copyStatus === "failed" ? (
            <p
              role="status"
              data-testid="donki-copy-failed"
              className="mt-2 rounded-xl border border-[#fed7aa] bg-[#fff7ed] px-3 py-2 text-center text-[13px] font-bold text-[#9a3412] break-keep"
            >
              자동 복사가 막혀 있습니다. 아래 주소를 탭한 뒤 복사해 주세요.
            </p>
          ) : null}

          <button
            type="button"
            onClick={handleOpenExternal}
            data-testid="donki-open-external"
            className="mt-3 flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-[#0F172A] px-4 py-3.5 text-[16px] font-extrabold tracking-[-0.03em] text-white break-keep transition-transform active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
          >
            사파리·크롬으로 바로 열기
          </button>

          <label className="mt-4 block">
            <span className="mb-1.5 block text-[12px] font-bold text-[#6b7280]">
              복사가 안 되면 아래 주소를 탭해 전체 선택하세요
            </span>
            <textarea
              ref={fallbackRef}
              readOnly
              rows={3}
              value={DONKI_COUPON_URL}
              data-testid="donki-copy-url-field"
              onFocus={(event) => selectAll(event.currentTarget)}
              onClick={(event) => selectAll(event.currentTarget)}
              className="w-full resize-none rounded-xl border border-[#d1d5db] bg-[#f8fafc] px-3 py-3 text-[13px] font-medium leading-[1.5] text-[#111827] break-all focus:border-[#FACC15] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
          </label>

          <section className="mt-5">
            <h2 className="mb-2.5 text-[16px] font-extrabold tracking-[-0.03em]">
              이렇게 다시 여세요
            </h2>
            <ol className="flex flex-col gap-2">
              {STEPS.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-[14px] bg-[#f8fafc] p-3"
                >
                  <span
                    className="mt-px flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[12px] font-extrabold text-white"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <p className="text-[13.5px] font-bold leading-[1.5] tracking-[-0.02em] break-keep">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-5 space-y-1.5 text-[12.5px] leading-[1.55] text-[#4b5563] break-keep">
            <p>※ 돈키페이백 공식 제휴 링크로 할인이 그대로 적용됩니다.</p>
            <p>
              ※ 스크린샷은 사용할 수 없으며, 돈키호테는 즉시 할인 전용(별도 페이백
              없음)입니다.
            </p>
          </section>

          <p className="mt-5 text-center text-xs">
            <Link
              to="/coupons"
              className="text-[#6b7280] underline decoration-[#d1d5db] underline-offset-2"
            >
              전체 쿠폰 목록 보기
            </Link>
          </p>
        </main>
      </div>
    </div>
  );
}
