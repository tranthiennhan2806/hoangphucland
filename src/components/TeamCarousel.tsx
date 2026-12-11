"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const SLIDES = [
    { src: "/images/1.jpg", alt: "Đội ngũ Thiên Khôi Group – Hoàng Phúc Land hoạt động sự kiện 1" },
    { src: "/images/2.jpg", alt: "Đội ngũ Thiên Khôi Group – Hoàng Phúc Land hoạt động sự kiện 2" },
    { src: "/images/3.jpg", alt: "Đội ngũ Thiên Khôi Group – Hoàng Phúc Land hoạt động sự kiện 3" },
    { src: "/images/4.jpg", alt: "Đội ngũ Thiên Khôi Group – Hoàng Phúc Land hoạt động sự kiện 4" },
    { src: "/images/5.jpg", alt: "Đội ngũ Thiên Khôi Group – Hoàng Phúc Land hoạt động sự kiện 5" },
    { src: "/images/6.jpg", alt: "Đội ngũ Thiên Khôi Group – Hoàng Phúc Land hoạt động sự kiện 6" },
    { src: "/images/7.jpg", alt: "Đội ngũ Thiên Khôi Group – Hoàng Phúc Land hoạt động sự kiện 7" },
    { src: "/images/8.jpg", alt: "Đội ngũ Thiên Khôi Group – Hoàng Phúc Land hoạt động sự kiện 8" },
];

export default function TeamCarousel() {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    const go = useCallback((dir: 1 | -1) => {
        setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length);
    }, []);

    // Auto-advance mỗi 4s, dừng khi hover/focus
    useEffect(() => {
        if (paused) return;
        const id = setInterval(() => go(1), 4000);
        return () => clearInterval(id);
    }, [paused, go]);

    // Hỗ trợ phím ← →
    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (e.key === "ArrowLeft") go(-1);
            if (e.key === "ArrowRight") go(1);
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [go]);

    return (
        <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label="Hình ảnh đội ngũ"
        >
            <div className="overflow-hidden rounded-3xl shadow-2xl ring-1 ring-gold/30">
                <div
                    className="flex transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${index * 100}%)` }}
                >
                    {SLIDES.map((s, i) => (
                        <div
                            key={s.src}
                            className="relative aspect-[4/3] w-full flex-shrink-0"
                            aria-hidden={i !== index}
                        >
                            <Image
                                src={s.src}
                                alt={s.alt}
                                fill
                                sizes="(max-width: 1152px) 100vw, 1152px"
                                className="object-cover"
                                priority={i === 0}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Nút prev / next */}
            <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Ảnh trước"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white backdrop-blur transition hover:bg-black/60"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <button
                type="button"
                onClick={() => go(1)}
                aria-label="Ảnh sau"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white backdrop-blur transition hover:bg-black/60"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
            </button>

            {/* Dots */}
            <div className="mt-4 flex justify-center gap-2">
                {SLIDES.map((s, i) => (
                    <button
                        key={s.src}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`Chuyển đến ảnh ${i + 1}`}
                        aria-current={i === index}
                        className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-2.5 bg-ink/25 hover:bg-ink/40"
                            }`}
                    />
                ))}
            </div>

            {/* Caption */}
            <p className="mt-3 text-center text-sm text-ink/60">
                Đội ngũ Thiên Khôi Group – Hoàng Phúc Land · Ảnh {index + 1}/{SLIDES.length}
            </p>
        </div>
    );
}