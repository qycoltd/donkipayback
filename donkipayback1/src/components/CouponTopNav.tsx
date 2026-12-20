import { Link, useLocation } from "react-router-dom";
import { DONKI_COUPON_URL } from "../data/benefitCopy";

const jumpItems = [
  { id: "donki", label: "돈키호테" },
  { id: "drugstore", label: "드럭스토어" },
  { id: "electronics", label: "가전" },
  { id: "department", label: "백화점" },
] as const;

export default function CouponTopNav() {
  const location = useLocation();
  const currentPath = location.pathname;
  const currentHash = location.hash.replace("#", "");
  const onAllCoupons = currentPath === "/coupons";

  const pageItems = [
    { path: "/coupons", label: "전체" },
    { path: DONKI_COUPON_URL, label: "돈키호테", isExternal: true },
    { path: "/drugstore", label: "드럭스토어" },
    { path: "/electronics", label: "가전" },
    { path: "/department", label: "백화점" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-2xl px-4">
        <div className="hide-scrollbar flex items-center justify-between overflow-x-auto whitespace-nowrap">
          {onAllCoupons
            ? (
              <>
                <Link
                  to="/coupons"
                  className={`border-b-2 px-3 py-4 text-sm font-medium ${
                    currentHash
                      ? "border-transparent text-gray-500 hover:text-black"
                      : "border-black text-black"
                  }`}
                >
                  전체
                </Link>
                {jumpItems.map((item) => {
                  const isActive = currentHash === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`border-b-2 px-3 py-4 text-sm font-medium transition-colors ${
                        isActive
                          ? "border-black text-black"
                          : "border-transparent text-gray-500 hover:text-black"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </>
            )
            : pageItems.map((item) => {
                const isActive = currentPath === item.path;

                if (item.isExternal) {
                  return (
                    <a
                      key={item.path}
                      href={item.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b-2 border-transparent px-3 py-4 text-sm font-medium text-gray-500 transition-colors hover:text-black"
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`border-b-2 px-3 py-4 text-sm font-medium transition-colors ${
                      isActive
                        ? "border-black text-black"
                        : "border-transparent text-gray-500 hover:text-black"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
        </div>
      </div>
    </nav>
  );
}
