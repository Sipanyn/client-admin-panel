// import styles from './product-images-modal.module.css';

import { useEffect, useState } from "react";

interface ProductImagesModalProps {
  open: boolean;
  images: string[];
  productName: string;
  onClose: () => void;
}

export default function ProductImagesModal({
  open,
  images,
  productName,
  onClose,
}: ProductImagesModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!open) return;

    setActiveIndex(0);
    setFailedImages({});
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open, images]);

  if (!open) return null;

  const hasImages = images.length > 0;

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const currentImage = images[activeIndex];
  const isCurrentFailed = failedImages[activeIndex];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4 py-6">
      <div className="w-full max-w-4xl rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              {productName} Images
            </h3>
            {hasImages ? (
              <p className="text-sm text-gray-500">
                {activeIndex + 1} / {images.length}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className="p-6">
          {!hasImages ? (
            <div className="flex h-80 flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 text-gray-400">
              <i className="bi bi-images text-4xl"></i>
              <p>No images available</p>
            </div>
          ) : (
            <>
              <div className="relative flex h-[420px] items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
                {!isCurrentFailed ? (
                  <img
                    src={currentImage}
                    alt={`${productName} ${activeIndex + 1}`}
                    className="h-full w-full object-contain"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activeIndex]: true,
                      }))
                    }
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-gray-400">
                    <i className="bi bi-image text-5xl"></i>
                    <span>Unable to load image</span>
                  </div>
                )}

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      className="absolute left-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow transition hover:bg-white"
                    >
                      <i className="bi bi-chevron-left"></i>
                    </button>

                    <button
                      type="button"
                      onClick={goNext}
                      className="absolute right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow transition hover:bg-white"
                    >
                      <i className="bi bi-chevron-right"></i>
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 ? (
                <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                  {images.map((image, index) => {
                    const failed = failedImages[index];

                    return (
                      <button
                        key={`${image}-${index}`}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                          activeIndex === index
                            ? "border-wood"
                            : "border-gray-200"
                        }`}
                      >
                        {!failed ? (
                          <img
                            src={image}
                            alt={`${productName} thumbnail ${index + 1}`}
                            className="h-full w-full object-cover"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [index]: true,
                              }))
                            }
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gray-50 text-gray-400">
                            <i className="bi bi-image"></i>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
