"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Ruler,
  ShoppingBag,
} from "lucide-react";
import {
  ALPHA_SIZES,
  CATALOG_SHIRTS,
  NUMERIC_SIZES,
  type CatalogShirt,
  type CommercialSize,
} from "@/data/catalog";
import { useAtelier } from "@/context/AtelierContext";
import { useMotion } from "@/context/MotionContext";
import { TailorFabricSwatch } from "@/components/TailorFabricSwatch";

function formatArsClean(amount: number): string {
  return `$${amount.toLocaleString("es-AR")}`;
}

function getEditorialDescription(shirt: CatalogShirt): string {
  if (shirt.fabricId === "pima") {
    return `${shirt.composition}. Hilado de fibra extra larga del valle de Piura con caída fluida, brillo satinado discreto y costura francesa.`;
  }
  if (shirt.fabricId === "italiano") {
    return `${shirt.composition}. Tejedurías del norte de Italia con trama respirable, frescura natural y calce sastrero.`;
  }
  if (shirt.fabricId === "donna") {
    return `${shirt.composition}. Moldería anatómica femenina diseñada en nuestro atelier con botones perlados.`;
  }
  return `${shirt.composition}. Algodón de uso diario con excelente estructura y planchado ágil.`;
}

export function ProductDetailClient({ shirt }: { shirt: CatalogShirt }) {
  const { addToSelection, openDrawer } = useAtelier();
  const { isMotionPaused } = useMotion();

  const sizes = shirt.sizeType === "alpha" ? ALPHA_SIZES : NUMERIC_SIZES;
  const defaultSize: CommercialSize = shirt.sizeType === "alpha" ? "M" : "40";
  const [selectedSize, setSelectedSize] = useState<CommercialSize>(defaultSize);
  const [viewMode, setViewMode] = useState<
    "prenda" | "cuello" | "tejido" | "puno"
  >("prenda");
  const [justAdded, setJustAdded] = useState(false);

  const installmentArs = Math.round(shirt.priceArs / 3);

  const relatedShirts = CATALOG_SHIRTS.filter((s) => s.id !== shirt.id)
    .sort((a, b) =>
      a.fabricId === shirt.fabricId && b.fabricId !== shirt.fabricId ? -1 : 1
    )
    .slice(0, 4);

  const handleAddToCart = () => {
    addToSelection(shirt, {
      mode: "commercial",
      commercialSize: selectedSize,
    });
    setJustAdded(true);
    openDrawer();
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="mx-auto w-full max-w-[1360px] px-5 pt-20 pb-12 sm:px-8 sm:pt-24 lg:px-10 lg:pt-28 lg:pb-16">
      {/* Accessible Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-muted"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link
              href="/coleccion"
              className="transition-colors hover:text-[#111113] dark:hover:text-white"
            >
              Colección
            </Link>
          </li>
          <li aria-hidden="true" className="opacity-40">
            /
          </li>
          <li>
            <Link
              href={`/coleccion?gama=${encodeURIComponent(shirt.fabricId)}`}
              className="transition-colors hover:text-[#111113] dark:hover:text-white"
            >
              {shirt.fabricLabel}
            </Link>
          </li>
          <li aria-hidden="true" className="opacity-40">
            /
          </li>
          <li
            aria-current="page"
            className="font-medium text-[#111113] dark:text-[#F8FAFC]"
          >
            {shirt.name}
          </li>
        </ol>
      </nav>

      {/* 2-Column Clean PDP Layout */}
      <div className="mt-2.5 grid grid-cols-1 items-start gap-3 sm:mt-4 sm:gap-5 lg:mt-6 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN: Desktop Vertical 3-Thumbnail Strip + Main Photo Stage */}
        <div className="flex flex-col items-center gap-3 lg:col-span-6 lg:flex-row lg:items-start lg:gap-3.5">
          {/* Desktop (lg+) Vertical 4-Thumbnail Strip on the Left — full height of main card */}
          <div
            role="tablist"
            aria-label="Vistas del producto"
            className="hidden shrink-0 flex-col justify-between gap-3 lg:flex lg:h-[520px]"
          >
            {/* Thumbnail 1: Vista Prenda */}
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "prenda"}
              aria-label="Vista Prenda"
              title="Vista Prenda"
              onClick={() => setViewMode("prenda")}
              className={`liquid-glass cursor-pointer relative w-24 flex-1 overflow-hidden rounded-2xl transition-all xl:w-28 ${
                viewMode === "prenda"
                  ? "!border-2 !border-[#16233B] opacity-100 shadow-md dark:!border-white"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shirt.studioImage}
                alt={`${shirt.name} — Vista prenda`}
                className="h-full w-full object-contain p-1.5 drop-shadow-[0_6px_10px_rgba(17,17,19,0.2)] dark:drop-shadow-[0_8px_12px_rgba(0,0,0,0.55)]"
              />
            </button>

            {/* Thumbnail 2: Detalle Cuello / Botones */}
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cuello"}
              aria-label="Detalle Cuello y Botones"
              title="Detalle Cuello / Botones"
              onClick={() => setViewMode("cuello")}
              className={`liquid-glass cursor-pointer relative w-24 flex-1 overflow-hidden rounded-2xl transition-all xl:w-28 ${
                viewMode === "cuello"
                  ? "!border-2 !border-[#16233B] opacity-100 shadow-md dark:!border-white"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shirt.studioImage}
                alt={`${shirt.name} — Detalle cuello y botones`}
                className="h-full w-full origin-top scale-[1.85] object-contain object-top p-1 drop-shadow-[0_6px_10px_rgba(17,17,19,0.2)] dark:drop-shadow-[0_8px_12px_rgba(0,0,0,0.55)]"
              />
            </button>

            {/* Thumbnail 3: Muestra de Tela */}
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "tejido"}
              aria-label="Muestra de Tela"
              title="Muestra de Tela"
              onClick={() => setViewMode("tejido")}
              style={{ backgroundColor: shirt.baseHex }}
              className={`cursor-pointer relative w-24 flex-1 overflow-hidden rounded-2xl transition-all xl:w-28 ${
                viewMode === "tejido"
                  ? "border-2 border-[#16233B] opacity-100 shadow-md dark:border-white"
                  : "border border-black/10 opacity-75 hover:opacity-100 dark:border-white/15"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shirt.studioImage}
                alt={`${shirt.name} — Muestra de tela`}
                className="h-full w-full scale-[3.2] object-cover object-center"
              />
            </button>

            {/* Thumbnail 4: Detalle Puño / Confección */}
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "puno"}
              aria-label="Detalle Puño y Confección"
              title="Detalle Puño / Confección"
              onClick={() => setViewMode("puno")}
              className={`liquid-glass cursor-pointer relative w-24 flex-1 overflow-hidden rounded-2xl transition-all xl:w-28 ${
                viewMode === "puno"
                  ? "!border-2 !border-[#16233B] opacity-100 shadow-md dark:!border-white"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shirt.studioImage}
                alt={`${shirt.name} — Detalle puño y confección`}
                className="h-full w-full origin-bottom-left scale-[1.75] object-contain object-bottom p-1 drop-shadow-[0_6px_10px_rgba(17,17,19,0.2)] dark:drop-shadow-[0_8px_12px_rgba(0,0,0,0.55)]"
              />
            </button>
          </div>

          {/* Main Photo Stage — Pure Liquid Glass with Floating Transparent RGBA Shirt */}
          <div className="liquid-glass relative flex h-[30svh] min-h-[200px] max-h-[255px] w-full flex-none items-center justify-center overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(22,35,59,0.10)] lg:aspect-[4/4.6] lg:h-[520px] lg:w-auto lg:min-h-0 lg:max-h-[540px] dark:shadow-[0_24px_60px_rgba(0,0,0,0.52)]">
            {/* Top crystalline Liquid Glass specular highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-white/45 via-white/12 to-transparent dark:from-white/14 dark:via-white/[0.03]"
            />

            <AnimatePresence mode="wait">
              {viewMode === "prenda" && (
                <motion.div
                  key="pdp-prenda"
                  initial={isMotionPaused ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={isMotionPaused ? undefined : { opacity: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="relative h-full w-full p-2.5 sm:p-4 lg:p-5"
                >
                  <picture className="block h-full w-full">
                    <source
                      media="(min-width: 768px)"
                      srcSet={shirt.studioImageHd}
                      type="image/webp"
                    />
                    <img
                      src={shirt.studioImage}
                      alt={shirt.name}
                      loading="eager"
                      fetchPriority="high"
                      className="h-full w-full object-contain object-center drop-shadow-[0_18px_28px_rgba(17,17,19,0.22)] dark:drop-shadow-[0_22px_34px_rgba(0,0,0,0.62)]"
                    />
                  </picture>
                </motion.div>
              )}

              {viewMode === "cuello" && (
                <motion.div
                  key="pdp-cuello"
                  initial={isMotionPaused ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={isMotionPaused ? undefined : { opacity: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="relative h-full w-full overflow-hidden p-2.5 sm:p-4"
                >
                  <picture className="block h-full w-full">
                    <source
                      media="(min-width: 768px)"
                      srcSet={shirt.studioImageHd}
                      type="image/webp"
                    />
                    <img
                      src={shirt.studioImage}
                      alt={`${shirt.name} — Detalle de cuello y botones`}
                      className="h-full w-full origin-top scale-[1.85] object-contain object-top drop-shadow-[0_18px_28px_rgba(17,17,19,0.22)] dark:drop-shadow-[0_22px_34px_rgba(0,0,0,0.62)]"
                    />
                  </picture>
                </motion.div>
              )}

              {viewMode === "tejido" && (
                <motion.div
                  key="pdp-tejido"
                  initial={isMotionPaused ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={isMotionPaused ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex h-full w-full items-center justify-center"
                >
                  <TailorFabricSwatch shirt={shirt} />
                </motion.div>
              )}

              {viewMode === "puno" && (
                <motion.div
                  key="pdp-puno"
                  initial={isMotionPaused ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={isMotionPaused ? undefined : { opacity: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="relative h-full w-full overflow-hidden p-2.5 sm:p-4"
                >
                  <picture className="block h-full w-full">
                    <source
                      media="(min-width: 768px)"
                      srcSet={shirt.studioImageHd}
                      type="image/webp"
                    />
                    <img
                      src={shirt.studioImage}
                      alt={`${shirt.name} — Detalle de puño y confección`}
                      className="h-full w-full origin-bottom-left scale-[1.75] object-contain object-bottom drop-shadow-[0_18px_28px_rgba(17,17,19,0.22)] dark:drop-shadow-[0_22px_34px_rgba(0,0,0,0.62)]"
                    />
                  </picture>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile (< lg) Compact 4-Thumbnail Row below main photo */}
          <div
            role="tablist"
            aria-label="Vistas del producto (móvil)"
            className="grid w-full grid-cols-4 gap-2 lg:hidden"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "prenda"}
              aria-label="Vista Prenda"
              onClick={() => setViewMode("prenda")}
              className={`liquid-glass cursor-pointer relative h-12 overflow-hidden rounded-xl transition-all sm:h-14 ${
                viewMode === "prenda"
                  ? "!border-2 !border-[#16233B] opacity-100 shadow-sm dark:!border-white"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shirt.studioImage}
                alt={`${shirt.name} — Vista prenda`}
                className="h-full w-full object-contain p-1"
              />
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cuello"}
              aria-label="Detalle Cuello y Botones"
              onClick={() => setViewMode("cuello")}
              className={`liquid-glass cursor-pointer relative h-12 overflow-hidden rounded-xl transition-all sm:h-14 ${
                viewMode === "cuello"
                  ? "!border-2 !border-[#16233B] opacity-100 shadow-sm dark:!border-white"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shirt.studioImage}
                alt={`${shirt.name} — Detalle cuello y botones`}
                className="h-full w-full origin-top scale-[1.85] object-contain object-top p-0.5"
              />
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "tejido"}
              aria-label="Muestra de Tela"
              onClick={() => setViewMode("tejido")}
              style={{ backgroundColor: shirt.baseHex }}
              className={`cursor-pointer relative h-12 overflow-hidden rounded-xl transition-all sm:h-14 ${
                viewMode === "tejido"
                  ? "border-2 border-[#16233B] opacity-100 shadow-sm dark:border-white"
                  : "border border-black/10 opacity-75 hover:opacity-100 dark:border-white/15"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shirt.studioImage}
                alt={`${shirt.name} — Muestra de tela`}
                className="h-full w-full scale-[3.2] object-cover object-center"
              />
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "puno"}
              aria-label="Detalle Puño y Confección"
              onClick={() => setViewMode("puno")}
              className={`liquid-glass cursor-pointer relative h-12 overflow-hidden rounded-xl transition-all sm:h-14 ${
                viewMode === "puno"
                  ? "!border-2 !border-[#16233B] opacity-100 shadow-sm dark:!border-white"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shirt.studioImage}
                alt={`${shirt.name} — Detalle puño y confección`}
                className="h-full w-full origin-bottom-left scale-[1.75] object-contain object-bottom p-0.5"
              />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Details, Commercial Size, Add to Cart, Bespoke Shortcut */}
        <div className="flex flex-col lg:col-span-6 lg:pt-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted lg:gap-2.5">
            <span className="ds-caption uppercase">{shirt.fabricLabel}</span>
            <span aria-hidden="true" className="opacity-35">
              ·
            </span>
            <span className="ds-mono text-[11px]">{shirt.refCode}</span>
          </div>

          <h1 className="mt-1 text-xl font-semibold tracking-tight text-[#111113] sm:text-2xl lg:mt-2 dark:text-white">
            {shirt.name}
          </h1>

          {/* Price + 3 Installments */}
          <div className="mt-1.5 flex items-baseline gap-3 lg:mt-4">
            <span className="font-sans text-xl font-semibold text-[#111113] tabular-nums sm:text-2xl dark:text-white">
              {formatArsClean(shirt.priceArs)}
            </span>
            {shirt.compareAtArs && (
              <span className="font-sans text-xs text-muted line-through tabular-nums sm:text-sm">
                {formatArsClean(shirt.compareAtArs)}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[11px] font-medium text-[#16233B] sm:text-xs lg:mt-1 dark:text-gold">
            3 cuotas sin interés de {formatArsClean(installmentArs)}
          </p>

          {/* Editorial Description */}
          <p className="ds-body mt-3 hidden text-muted sm:block lg:mt-5">
            {getEditorialDescription(shirt)}
          </p>

          {/* Commercial Size Selector — 1 Single Row (Border + Glass Tint Active State) */}
          <div className="mt-2.5 lg:mt-7">
            <div className="flex items-center justify-between">
              <span className="ds-caption font-semibold text-[#111113] uppercase dark:text-white">
                Talle comercial
              </span>
              <Link
                href="/como-medir"
                className="inline-flex items-center gap-1 text-xs text-muted underline-offset-4 hover:text-[#111113] hover:underline dark:hover:text-white"
              >
                <Ruler className="h-3 w-3" aria-hidden="true" />
                <span>Guía de medidas</span>
              </Link>
            </div>

            <div className="mt-1.5 grid grid-cols-5 gap-2 lg:mt-2.5">
              {sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <motion.button
                    key={size}
                    type="button"
                    aria-pressed={active}
                    whileHover={isMotionPaused ? undefined : { scale: 1.04 }}
                    whileTap={isMotionPaused ? undefined : { scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    onClick={() => setSelectedSize(size)}
                    className={`cursor-pointer flex min-h-[38px] w-full items-center justify-center rounded-full text-xs font-semibold transition-colors lg:min-h-[44px] ${
                      active
                        ? "border-2 border-[#16233B] bg-[#16233B]/10 text-[#16233B] dark:border-white dark:bg-white/12 dark:text-white"
                        : "border border-black/12 bg-white/55 text-[#111113]/80 hover:border-black/25 hover:bg-white/80 dark:border-white/16 dark:bg-white/[0.04] dark:text-white/80 dark:hover:border-white/30 dark:hover:bg-white/[0.1]"
                    }`}
                  >
                    {size}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Primary CTA: Exclusive Solid Protagonist (#16233B / dark:bg-white) */}
          <div className="mt-3 space-y-2 lg:mt-7 lg:space-y-3">
            <motion.button
              id="pdp-add-to-cart"
              type="button"
              whileHover={isMotionPaused ? undefined : { scale: 1.01 }}
              whileTap={isMotionPaused ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={handleAddToCart}
              className="ds-btn-primary min-h-[44px] w-full lg:min-h-[48px]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Agregada a tu bolsa</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Agregar al carrito</span>
                </>
              )}
            </motion.button>

            <p className="text-center text-xs text-muted">
              Despacho en 24–48 hs · Cambios y ajustes sin cargo
            </p>

            {/* Secondary Clean Bespoke Link */}
            <Link
              href={`/a-medida?tela=${encodeURIComponent(shirt.id)}`}
              className="ds-btn-secondary w-full min-h-[48px]"
            >
              <span>¿La querés a medida? Armala sin cargo</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* RELATED SUGGESTIONS: También te puede interesar */}
      <section
        aria-labelledby="related-heading"
        className="mt-8 border-t border-black/10 pt-6 lg:mt-10 lg:pt-8 dark:border-white/10"
      >
        <h2 id="related-heading" className="ds-h2">
          También te puede interesar
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
          {relatedShirts.map((item) => (
            <motion.div
              key={item.id}
              whileHover={isMotionPaused ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
            >
              <Link
                href={`/coleccion/${item.id}`}
                className="group liquid-glass flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300 hover:border-black/20 dark:hover:border-white/28"
              >
                <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-transparent p-3">
                  <picture className="block h-full w-full">
                    <source
                      media="(min-width: 768px)"
                      srcSet={item.studioImageHd}
                      type="image/webp"
                    />
                    <img
                      src={item.studioImage}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-contain object-center drop-shadow-[0_12px_18px_rgba(17,17,19,0.18)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.04] dark:drop-shadow-[0_16px_24px_rgba(0,0,0,0.58)]"
                    />
                  </picture>
                </div>
                <div className="p-3">
                  <p className="ds-h3 truncate text-xs sm:text-sm">{item.name}</p>
                  <p className="mt-0.5 font-sans text-xs font-medium text-muted tabular-nums">
                    {formatArsClean(item.priceArs)}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
