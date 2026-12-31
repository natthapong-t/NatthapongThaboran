"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { GalleryImage } from "@/lib/types";

interface GalleryProps {
  images: GalleryImage[];
  layout?: "continuous" | "compare" | "devices";
  onOpen: (image: GalleryImage) => void;
}

export function ProjectGallery({ images, layout, onOpen }: GalleryProps) {
  const { language } = useLanguage();
  const th = language === "th";
  const [expanded, setExpanded] = useState(false);
  const continuous = layout === "continuous";
  const visible = continuous && !expanded ? images.slice(0, 1) : images;

  return (
    <div className="case-media">
      <div className={`gallery ${layout ?? ""}`}>
        {visible.map((image, i) => {
          const caption = image.caption[language];
          const wide = continuous || (visible.length % 2 === 1 && i === visible.length - 1);
          return (
            <figure key={image.src} className={wide ? "wide" : ""}>
              <button className="enlarge" type="button" onClick={() => onOpen(image)}
                aria-label={`${th ? "ขยายภาพ" : "Enlarge image"} — ${caption}`} aria-haspopup="dialog">
                <span className="image-frame">
                  <Image src={image.src} alt="" width={image.width} height={image.height}
                    sizes={wide || (layout === "devices" && i === 0) ? "(max-width: 860px) 100vw, 810px" : "(max-width: 700px) 100vw, 460px"} />
                </span>
                {!continuous && (
                  <span className="image-caption"><ZoomIn size={17} aria-hidden="true" />{caption}</span>
                )}
              </button>
            </figure>
          );
        })}
      </div>
      {continuous && (
        <div className="site-actions">
          <button type="button" className="text-link" onClick={() => onOpen(images[0])} aria-haspopup="dialog">
            <ZoomIn size={17} aria-hidden="true" />{th ? "ขยายภาพ" : "Enlarge"}
          </button>
          <button type="button" className="expand-site text-link" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
            {expanded ? (th ? "ย่อหน้าเว็บ" : "Collapse preview") : (th ? "ดูหน้าเว็บเต็ม" : "Show full homepage")}
            <ChevronDown size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

interface ViewerProps {
  images: GalleryImage[];
  initialIndex: number;
  onDismiss: () => void;
}

export function ImageViewer({ images, initialIndex, onDismiss }: ViewerProps) {
  const { language } = useLanguage();
  const th = language === "th";
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const current = images[index];

  function navigate(delta: number) {
    setZoom(false);
    setIndex((i) => (i + delta + images.length) % images.length);
    frame.current?.scrollTo(0, 0);
  }

  return (
    <dialog
      className="viewer"
      aria-label={th ? "ภาพผลงาน" : "Project images"}
      ref={(node) => {
        dialog.current = node;
        if (node && !node.open) node.showModal();
      }}
      onClose={onDismiss}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          navigate(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      <div className="viewer-toolbar">
        <span>{index + 1} / {images.length}</span>
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => navigate(-1)} aria-label={th ? "ภาพก่อนหน้า" : "Previous image"}>
              <ChevronLeft />
            </button>
            <button type="button" onClick={() => navigate(1)} aria-label={th ? "ภาพถัดไป" : "Next image"}>
              <ChevronRight />
            </button>
          </>
        )}
        <button type="button" aria-label={th ? "แสดงขนาดจริง" : "Actual size"} aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button type="button" aria-label={th ? "ปิดภาพ" : "Close image"} onClick={() => dialog.current?.close()}>
          <X />
        </button>
      </div>
      <div className="viewer-frame" ref={frame} data-zoom={zoom} tabIndex={0}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <Image
          key={current.src} src={current.src} alt={current.caption[language]}
          width={current.width} height={current.height} unoptimized loading="eager"
        />
      </div>
      <p aria-live="polite">{current.caption[language]}</p>
    </dialog>
  );
}
