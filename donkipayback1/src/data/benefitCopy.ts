export const BENEFIT_STANDARD_DATE = "2026.12.20 기준";

export const PAYOUT_TIMING = "확인 후 영업일 5일 이내";

export const PAYOUT_COPY =
  "확인 후 영업일 5일 이내 카카오페이로 지급해 드립니다";

export const RECEIPT_CONFIRM_COPY =
  "카카오톡 1:1 채팅으로 영수증을 보내주시면(24시간 접수) 확인 후 같은 채팅방으로 접수 확인 답장을 드리며, 검토 완료 후 영업일 5일 이내 카카오페이로 지급됩니다.";

export const KAKAO_SUPPORT_HOURS =
  "카카오톡 1:1 상담: 24시간 운영 (매일 00:00~23:59)";

export const BUSINESS_NAME = "상호 주식회사 큐와이";
export const BUSINESS_CEO = "대표 최군";
export const BUSINESS_REG_NO = "사업자등록번호 657-81-03267";
export const BUSINESS_ADDRESS =
  "주소 서울특별시 금천구 가산디지털2로 166, 1004호(가산동, 에이스 K1타워)";
export const BUSINESS_CUSTOMER_CENTER = "고객센터 1544-9687";

export const COUPON_ONLY_PAYBACK_NOTE = "쿠폰 할인 전용 · 페이백 없음";

export const DUTY_FREE_COPY =
  "면세는 출국 시 공항 키오스크 면세 환급 방식이며, 세전 5,000엔 이상 구매 시 적용됩니다.";

export const LEGACY_TAX_FREE_NOTE =
  "쿠폰 이미지에 적힌 매장 내 면세·TAX FREE 안내는 구 기준일 수 있습니다. 현재 면세는 출국 시 공항 키오스크 면세 환급 방식이며, 세전 5,000엔 이상입니다.";

export const COUPON_CHECKOUT_NOTE =
  "계산 전에 쿠폰 바코드를 직원에게 보여 주세요. 쿠폰 유효기간은 각 쿠폰 이미지에 표시된 날짜를 확인해 주세요.";

// Keep this URL exactly as-is. The official coupon page reads ptcd from the
// first query value only, so extra params such as lang=ko break the partner code.
// Korean UI is selected automatically from the phone browser language.
export const DONKI_COUPON_URL =
  "https://japanportal.donki-global.com/coupon/?ptcd=0136000004";

export const PAYBACK_5_STORES =
  "드럭스토어(고쿠민·선드럭·코스모스·스기), 에디온";

export const PAYBACK_5_CONDITIONS =
  "영수증 1장 세금 포함 5,500엔 이상 면세 구매 기준, 확인 후 영업일 5일 이내 카카오페이 지급";

export const PAYBACK_2_STORES = "다이마루·마쓰자카야·킨테츠 백화점";

export const PAYBACK_2_EXCEPTIONS =
  "후쿠오카 다이마루 제외, 마쓰자카야는 나고야점·우에노점만 적용";

export const LUXURY_PAYBACK_HEADING =
  "명품 브랜드 · 쿠폰 할인 없이 2% 페이백 · 결제 전 바코드 스캔 필수";
export const LUXURY_PAYBACK_DAIMARU_KINTETSU =
  "다이마루·킨테츠: 불가리 · 미우미우 · 프라다 · 구찌 · 에르메스 · 까르띠에 · 몽클레르 · 보테가베네타";
export const LUXURY_PAYBACK_PARCO = "신사이바시 파르코: 에르메스 · 구찌";
export const LUXURY_PAYBACK_EXCLUSIONS = "제외: 루이비통 · 코치 · 중고 명품";
export const LUXURY_PAYBACK_CONFIRM =
  "층·매장별 적용 여부는 결제 전에 확인해 주세요.";
export const LUXURY_PAYBACK_LINES = [
  LUXURY_PAYBACK_HEADING,
  LUXURY_PAYBACK_DAIMARU_KINTETSU,
  LUXURY_PAYBACK_PARCO,
  LUXURY_PAYBACK_EXCLUSIONS,
  LUXURY_PAYBACK_CONFIRM,
] as const;
export const LUXURY_PAYBACK_NOTICE = LUXURY_PAYBACK_LINES.join(" ");

export const COUPON_ONLY_STORES = "돈키호테, 빅카메라";

export const DONKI_COUPON_CONDITIONS =
  "세금 포함 11,000엔 이상 5% · 33,000엔 이상 7%";

export const COUPON_ONLY_NOTE = "쿠폰 즉시 할인 전용 (별도 페이백 없음)";
