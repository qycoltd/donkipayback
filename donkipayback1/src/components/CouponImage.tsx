import { useCallback, useState, type Ref } from "react";

type CouponImageProps = {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  onLoad?: () => void;
  imgRef?: Ref<HTMLImageElement>;
};

function assignRef(ref: Ref<HTMLImageElement> | undefined, node: HTMLImageElement | null) {
  if (!ref) return;
  if (typeof ref === "function") {
    ref(node);
    return;
  }
  ref.current = node;
}

export default function CouponImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  onLoad,
  imgRef,
}: CouponImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [errorSrc, setErrorSrc] = useState<string | null>(null);

  const isReady = loadedSrc === src;
  const isError = errorSrc === src;

  const markLoaded = useCallback(
    (loaded: string) => {
      setLoadedSrc(loaded);
      setErrorSrc((current) => (current === loaded ? null : current));
      if (loaded === src) onLoad?.();
    },
    [onLoad, src],
  );

  const setImageNode = useCallback(
    (node: HTMLImageElement | null) => {
      assignRef(imgRef, node);
      if (node?.complete && node.naturalWidth > 0) {
        markLoaded(src);
      }
    },
    [imgRef, markLoaded, src],
  );

  return (
    <div
      className={`relative ${wrapperClassName}`}
      data-coupon-image-src={src}
      data-coupon-image-status={isError ? "error" : isReady ? "ready" : "loading"}
    >
      {!isReady ? (
        <div
          className="flex h-full min-h-[160px] w-full items-center justify-center bg-[#F3F4F6] px-4 py-8 text-center"
          role="status"
          aria-live="polite"
        >
          <p className="text-[15px] font-bold leading-snug text-[#374151] break-keep">
            {isError
              ? "쿠폰 이미지를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
              : "쿠폰 이미지를 불러오는 중…"}
          </p>
        </div>
      ) : null}
      {isError ? null : (
        <img
          key={src}
          ref={setImageNode}
          src={src}
          alt={alt}
          className={
            isReady
              ? className
              : "pointer-events-none absolute h-px w-px opacity-0"
          }
          onLoad={() => markLoaded(src)}
          onError={() => {
            setErrorSrc(src);
            setLoadedSrc((current) => (current === src ? null : current));
          }}
        />
      )}
    </div>
  );
}
