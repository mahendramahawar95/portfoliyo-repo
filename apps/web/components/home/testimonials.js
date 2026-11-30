"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Carousel, CarouselAutoplayToggle, CarouselContent, CarouselDots, CarouselItem, useCarousel, } from "@repo/ui";
import Image from "next/image";
import TiltCard from "../animations/TiltCard";
import { Section } from "../shared/section/section";
import { Badge } from "../shared/badge/badge";
import { SectionHeading } from "../shared/section-heading/section-heading";
const TESTIMONIALS = [
    {
        name: "Product Strategy 1",
        description: "From idea to execution, we help shape AI-powered products that win.",
        readmore: "Read more",
        image: "/ai.jpg",
    },
    {
        name: "Product Strategy 2",
        description: "From idea to execution, we help shape AI-powered products that win.",
        readmore: "Read more",
        image: "/ai.jpg",
    },
    {
        name: "Product Strategy 3",
        description: "From idea to execution, we help shape AI-powered products that win.",
        readmore: "Read more",
        image: "/ai.jpg",
    },
    {
        name: "Product Strategy 4",
        description: "From idea to execution, we help shape AI-powered products that win.",
        readmore: "Read more",
        image: "/ai.jpg",
    },
    {
        name: "Product Strategy 5",
        description: "From idea to execution, we help shape AI-powered products that win.",
        readmore: "Read more",
        image: "/ai.jpg",
    },
    {
        name: "Product Strategy 6",
        description: "From idea to execution, we help shape AI-powered products that win.",
        readmore: "Read more",
        image: "/ai.jpg",
    },
    {
        name: "Product Strategy 7",
        description: "From idea to execution, we help shape AI-powered products that win.",
        readmore: "Read more",
        image: "/ai.jpg",
    },
    {
        name: "Product Strategy 8",
        description: "From idea to execution, we help shape AI-powered products that win.",
        readmore: "Read more",
        image: "/ai.jpg",
    },
];
/* Minimum slides needed for the 3D loop to look right (center + 3 each side) */
const MIN_SLIDES = 7;
/* Repeats items until we reach MIN_SLIDES, so any count (1, 3, 5, 50...) works */
function fillSlides(items, min = MIN_SLIDES) {
    if (items.length === 0)
        return [];
    if (items.length >= min)
        return items;
    const repeats = Math.ceil(min / items.length);
    return Array.from({ length: repeats }, () => items).flat();
}
function getCoverflowStyle(offset) {
    const abs = Math.abs(offset);
    const dir = Math.sign(offset);
    if (abs === 0) {
        return {
            transform: "perspective(1200px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.2)",
            zIndex: 30,
            opacity: 1,
        };
    }
    if (abs === 1) {
        return {
            transform: `perspective(1200px) translate3d(${dir * 12}%, 0px, -150px) rotateX(0deg) rotateY(${-dir * 18}deg) rotateZ(0deg) scale(0.9)`,
            zIndex: 20,
            opacity: 0.9,
        };
    }
    if (abs === 2) {
        return {
            transform: `perspective(500px) translate3d(${-dir * 12}%, 0px, -150px) rotateX(0deg) rotateY(${-dir * 18}deg) rotateZ(0deg) scale(0.9)`,
            zIndex: 10,
            opacity: 0.6,
        };
    }
    return {
        transform: `perspective(500px) translate3d(${-dir * 12}%, 0px, -150px) rotateX(0deg) rotateY(${-dir * 18}deg) rotateZ(0deg) scale(0.9)`,
        opacity: 0,
    };
}
function CoverflowSlide({ index, total, children, }) {
    const { selectedIndex } = useCarousel();
    let offset = index - selectedIndex;
    if (offset > total / 2)
        offset -= total;
    if (offset < -total / 2)
        offset += total;
    return (_jsx("div", { className: "h-full transition-all duration-500 ease-out will-change-transform", style: getCoverflowStyle(offset), children: children }));
}
export default function Testimomials({ items = TESTIMONIALS, }) {
    const slides = fillSlides(items);
    if (slides.length === 0)
        return null;
    return (_jsxs(Section, { id: "testimonial", className: " bg-transparent overflow-hidden", children: [_jsxs("div", { className: "text-center", children: [_jsx(Badge, { text: "Product Engineering" }), _jsx(SectionHeading, { align: "center", descClass: "", heading: "Solutions Rooted in Design, Powered by AI", description: "We blend design, engineering, and AI to build digital products that scale.", headingClass: "mb-4 mt-4 font-bold tracking-tight text-primary-dark max-w-[738px]", className: "mb-0" })] }), _jsxs(Carousel, { opts: { align: "center", loop: slides.length > 1 }, className: "w-full mx-auto", children: [_jsx(CarouselContent, { className: "py-24", children: slides.map((t, index) => (_jsx(CarouselItem, { className: "basis-[54.380%] sm:basis-[28.380%] lg:basis-[22.380%] pl-0 ", children: _jsx(CoverflowSlide, { index: index, total: slides.length, children: _jsx(TiltCard, { className: "tilt-card p-0 w-full rounded-3xl", children: _jsxs("div", { className: "h-full justify-between gap-md rounded-xl overflow-hidden bg-white shadow-xl", children: [_jsx("div", { className: "w-full", children: _jsx("div", { className: "overflow-hidden", children: _jsx(Image, { src: t.image, alt: t.name, className: "aspect-square object-cover h-56 w-full", width: 400, height: 100, priority: index < 3 }) }) }), _jsxs("div", { className: " p-md bg-dark-bg", children: [_jsx("div", { className: " gap-sm min-h-28", children: _jsxs("div", { children: [_jsx("h5", { className: "text-h5 mb-2 mt-0 font-bold text-white", children: t.name }), _jsx("p", { className: "text-xs text-white mb-4", children: t.description })] }) }), _jsx("div", { className: "flex items-center text-primary gap-1 text-xs  font-bold", children: t.readmore })] })] }) }) }) }, `${t.name}-${index}`))) }), _jsxs("div", { className: "mt-4 flex items-center justify-center gap-3", children: [_jsx(CarouselDots, { className: "mt-0" }), _jsx(CarouselAutoplayToggle, {})] })] })] }));
}
