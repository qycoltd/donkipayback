import { LUXURY_PAYBACK_LINES } from "./benefitCopy";

export type CouponCategoryId = "drugstore" | "electronics" | "department";

export type BarcodeFocus = "top" | "middle" | "bottom" | "full";

export interface CouponStore {
  id: string;
  name: string;
  couponImages: string[];
  barcodeFocus: BarcodeFocus;
  headerSubtitle: string;
  enlargeLabel: string;
  caption: string;
  conditions: string[];
  codeOnlyNote?: string;
  paybackEligible: boolean;
}

export interface CouponCategory {
  id: CouponCategoryId;
  name: string;
  storesLabel: string;
  pill: string;
  tileBenefits?: string[];
  tileNote?: string;
  accent: {
    badge: string;
    pillBg: string;
    pillText: string;
    header: string;
    headerAlt: string;
  };
  stores: CouponStore[];
}

export const KAKAO_PAYBACK_URL = "https://pf.kakao.com/_VITdX/chat";

export const DUTY_FREE_PAGE_NOTICE =
  "※ 면세 안내(2026.12.20 기준): 이미지 내 '면세 10%'는 매장 내 즉시 차감이 아닌 출국 시 공항 키오스크 면세 환급(세전 5,000엔 이상) 기준으로 적용됩니다.";

export const PAYBACK_SUMMARY =
  "드럭스토어·에디온 5% / 일부 백화점 페이백 2% · 영수증 1장 세금 포함 5,500엔 이상 면세 구매 · 확인 후 영업일 5일 이내 카카오페이 지급";

const PAYBACK_5 =
  "페이백: 대상 구매 건 5% · 영수증 1장 세금 포함 5,500엔 이상 면세 구매 · 2026.12.20 기준 · 확인 후 영업일 5일 이내 카카오페이 지급";

const PAYBACK_2 =
  "페이백: 대상 구매 건 2% · 영수증 1장 세금 포함 5,500엔 이상 면세 구매 · 2026.12.20 기준 · 확인 후 영업일 5일 이내 카카오페이 지급";

export const couponCategories: CouponCategory[] = [
  {
    id: "drugstore",
    name: "드럭스토어",
    storesLabel: "고쿠민 · 선드럭 · 코스모스 · 스기",
    pill: "페이백 5%",
    accent: {
      badge: "bg-[#15803D]",
      pillBg: "bg-[#DCFCE7]",
      pillText: "text-[#166534]",
      header: "bg-[#065F46]",
      headerAlt: "bg-[#15803D]",
    },
    stores: [
      {
        id: "kokumin",
        name: "고쿠민",
        couponImages: ["/image/drugstore/고쿠민.jpg"],
        barcodeFocus: "bottom",
        headerSubtitle: "쿠폰 5~8% 할인 · 대상 구매 건 5% 페이백",
        enlargeLabel: "바코드 크게 보기",
        caption: "바코드를 직원에게 먼저 보여주세요",
        paybackEligible: true,
        conditions: [
          "계산 전에 쿠폰 바코드를 직원에게 보여 주세요.",
          "할인: 세금 제외 1만엔 이상 5%, 3만엔 이상 8% (쿠폰 이미지 기준).",
          "유효기간은 쿠폰 이미지에 표시된 날짜를 확인해 주세요.",
          PAYBACK_5,
        ],
      },
      {
        id: "sundrug",
        name: "선드럭",
        couponImages: ["/image/drugstore/선드럭.jpg"],
        barcodeFocus: "top",
        headerSubtitle: "쿠폰 3~5% 할인 · 대상 구매 건 5% 페이백",
        enlargeLabel: "바코드 크게 보기",
        caption: "바코드를 직원에게 먼저 보여주세요",
        paybackEligible: true,
        conditions: [
          "계산 전에 쿠폰 바코드를 직원에게 보여 주세요.",
          "할인: 세금 제외 1만엔 이상 3%, 3만엔 이상 5% (쿠폰 이미지 기준).",
          "유효기간은 쿠폰 이미지에 표시된 날짜를 확인해 주세요.",
          PAYBACK_5,
        ],
      },
      {
        id: "cosmos",
        name: "코스모스",
        couponImages: ["/image/drugstore/코스모스.jpg"],
        barcodeFocus: "bottom",
        headerSubtitle: "쿠폰 5~9% 할인 · 대상 구매 건 5% 페이백",
        enlargeLabel: "바코드 크게 보기",
        caption: "바코드를 직원에게 먼저 보여주세요",
        paybackEligible: true,
        conditions: [
          "계산 전에 쿠폰 바코드를 직원에게 보여 주세요.",
          "할인: 1만엔 이상 5%, 3만엔 이상 7%, 5만엔 이상 9% (쿠폰 이미지 기준).",
          "대상 매장: 도쿄·오사카·교토·히로시마 등 일부 매장.",
          "유효기간은 쿠폰 이미지에 표시된 날짜를 확인해 주세요.",
          PAYBACK_5,
        ],
      },
      {
        id: "sugi",
        name: "스기",
        couponImages: [
          "/image/drugstore/스기.jpg",
          "/image/drugstore/스기2.jpg",
        ],
        barcodeFocus: "full",
        headerSubtitle: "쿠폰 4~8% 할인 · 대상 구매 건 5% 페이백",
        enlargeLabel: "바코드 크게 보기",
        caption: "바코드를 직원에게 먼저 보여주세요",
        paybackEligible: true,
        conditions: [
          "계산 전에 쿠폰 바코드를 직원에게 보여 주세요.",
          "할인: 1만~29,999엔 4%, 3만~49,999엔 6%, 5만엔 이상 8%. 임의 1품목 15% 쿠폰도 있습니다.",
          "유효기간: 2026.3.1~2027.2.28. 사용 가능 매장은 두 번째 안내 이미지를 확인해 주세요.",
          PAYBACK_5,
        ],
      },
    ],
  },
  {
    id: "electronics",
    name: "가전",
    storesLabel: "에디온 · 빅카메라",
    pill: "에디온 5%",
    tileBenefits: [
      "에디온 쿠폰 5~7% · 페이백 5%",
      "빅카메라 쿠폰 3~7% · 페이백 없음",
    ],
    tileNote:
      "쿠폰은 계산대 즉시 할인, 페이백은 영수증 전송 후 확인 후 영업일 5일 이내 별도 지급",
    accent: {
      badge: "bg-[#1D4ED8]",
      pillBg: "bg-[#DBEAFE]",
      pillText: "text-[#1E40AF]",
      header: "bg-[#1E40AF]",
      headerAlt: "bg-[#1D4ED8]",
    },
    stores: [
      {
        id: "edion",
        name: "에디온",
        couponImages: ["/image/electronics/에디온.jpg"],
        barcodeFocus: "middle",
        headerSubtitle: "쿠폰 5~7% 할인 · 대상 구매 건 5% 페이백",
        enlargeLabel: "바코드 크게 보기",
        caption: "바코드를 직원에게 먼저 보여주세요",
        paybackEligible: true,
        conditions: [
          "계산 전에 쿠폰 바코드를 직원에게 보여 주세요. ①카운트JAN과 ②값인JAN을 모두 스캔해야 합니다.",
          "할인: 대상 상품 7% 또는 5% (쿠폰 이미지 기준).",
          "유효기간: 2027.12.31.",
          PAYBACK_5,
        ],
      },
      {
        id: "biccamera",
        name: "빅카메라",
        couponImages: ["/image/electronics/빅카메라.jpg"],
        barcodeFocus: "middle",
        headerSubtitle: "쿠폰 3~7% 할인 · 별도 페이백 없음",
        enlargeLabel: "바코드 크게 보기",
        caption: "바코드를 직원에게 먼저 보여주세요",
        paybackEligible: false,
        conditions: [
          "계산 전에 쿠폰 바코드를 직원에게 보여 주세요.",
          "할인: 상품군별 5% · 3% · 7% (쿠폰 이미지 기준).",
          "유효기간: 2027/04/30.",
          "빅카메라는 쿠폰 즉시 할인 전용이며 별도 페이백은 없습니다. 2026.12.20 기준.",
        ],
      },
    ],
  },
  {
    id: "department",
    name: "백화점",
    storesLabel: "다이마루 · 마쓰자카야 · 킨테츠",
    pill: "일부 백화점 페이백 2%",
    accent: {
      badge: "bg-[#B45309]",
      pillBg: "bg-[#FEF3C7]",
      pillText: "text-[#92400E]",
      header: "bg-[#92400E]",
      headerAlt: "bg-[#B45309]",
    },
    stores: [
      {
        id: "daimaru",
        name: "다이마루",
        couponImages: [
          "/image/department/다이마루1.jpg",
          "/image/department/다이마루2.jpg",
          "/image/department/다이마루3.jpg",
        ],
        barcodeFocus: "bottom",
        headerSubtitle: "쿠폰 5% 할인 · 대상 구매 건 2% 페이백",
        enlargeLabel: "바코드 크게 보기",
        caption: "바코드를 직원에게 먼저 보여주세요",
        paybackEligible: true,
        conditions: [
          "계산 전에 쿠폰 바코드를 직원에게 보여 주세요.",
          "할인: 세금 포함 3,000엔 이상 구매 시 5% (쿠폰 이미지 기준).",
          "유효기간: 2027년 8월 31일까지.",
          "후쿠오카 다이마루 제외.",
          ...LUXURY_PAYBACK_LINES,
          PAYBACK_2,
        ],
      },
      {
        id: "matsuzakaya",
        name: "마쓰자카야",
        couponImages: [
          "/image/department/다이마루1.jpg",
          "/image/department/다이마루2.jpg",
        ],
        barcodeFocus: "bottom",
        headerSubtitle: "쿠폰 5% 할인 · 대상 구매 건 2% 페이백",
        enlargeLabel: "바코드 크게 보기",
        caption: "바코드를 직원에게 먼저 보여주세요",
        paybackEligible: true,
        conditions: [
          "계산 전에 쿠폰 바코드를 직원에게 보여 주세요.",
          "할인: 세금 포함 3,000엔 이상 구매 시 5% (쿠폰 이미지 기준).",
          "유효기간: 2027년 8월 31일까지.",
          "마쓰자카야는 나고야점·우에노점만 적용.",
          PAYBACK_2,
        ],
      },
      {
        id: "kintetsu",
        name: "킨테츠",
        couponImages: ["/image/department/킨테츠.jpg"],
        barcodeFocus: "top",
        headerSubtitle: "쿠폰 5% 할인 · 대상 구매 건 2% 페이백",
        enlargeLabel: "쿠폰 크게 보기",
        caption: "쿠폰 코드 Z114-10을 직원에게 먼저 보여주세요",
        paybackEligible: true,
        codeOnlyNote:
          "킨테츠 쿠폰은 스캔용 바코드가 아니라 쿠폰 코드 Z114-10이 적힌 안내 포스터입니다. 계산 전에 이 화면을 보여 주세요.",
        conditions: [
          "계산 전에 쿠폰 코드 Z114-10이 보이는 화면을 직원에게 보여 주세요.",
          "할인: 2,000엔 이상 구매 시 5%.",
          "유효기간: 2027/2/28.",
          ...LUXURY_PAYBACK_LINES,
          PAYBACK_2,
        ],
      },
    ],
  },
];

export function getCouponCategory(id: string | null | undefined) {
  return couponCategories.find((category) => category.id === id) ?? null;
}
