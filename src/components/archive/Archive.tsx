"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import KeyboardKey from "./KeyboardKey";
import ArchiveCard from "./ArchiveCard";
import ArchiveArt from "./ArchiveArt";

import {
  archiveFilters,
  archiveItems,
  formatCount,
  getCategoryCount,
  type ArchiveFilter,
  type ArchiveItem,
} from "./archive.data";

export default function Archive() {
  const [filter, setFilter] = useState<ArchiveFilter>("All");

  const [selectedItem, setSelectedItem] =
    useState<ArchiveItem | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredItems = archiveItems.filter(
    (item) => filter === "All" || item.category === filter
  );

  useEffect(() => {
    if (selectedItem && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, [selectedItem]);

  function openStudy(item: ArchiveItem) {
    setSelectedItem(item);
  }

  function closeStudy() {
    dialogRef.current?.close();
  }

  function openRandomStudy() {
    if (filteredItems.length === 0) return;

    const randomIndex = Math.floor(
      Math.random() * filteredItems.length
    );

    openStudy(filteredItems[randomIndex]);
  }

  function resetFilter() {
    setFilter("All");
  }

  function scrollToContact() {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.getElementById("contact")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <div className="work">
      <div className="frame">
        <h2 className="title">
        {"{ C }"}  Archive
        </h2>

        <section
          id="archive"
          aria-labelledby="archive-heading"
          className="
            w-full min-w-0 scroll-mt-6
            px-3 py-12
            md:px-10 md:py-28
          "
        >
          <ArchiveHeader />

          {/* Keyboard wrapper */}

          <div
            role="region"
            aria-label="Creative keyboard"
            className="mt-4 w-full min-w-0 pb-8"
          >
            <div className="relative mt-6 w-full min-w-0 pt-16">
              <KeyboardCable />

              {/* Keyboard casing */}

              <div
                className="
                  relative w-full min-w-0
                  rounded-[22px]
                  border border-[#37332f]
                  bg-[#e0dcd2]
                  p-3 pb-6
                  text-[#181818]
                  shadow-[0_10px_0_#a49d90,0_11px_0_1px_#37332f,0_23px_30px_-12px_#00000035]
                  md:p-4 md:pb-7
                  xl:p-6 xl:pb-8
                "
              >
                {/* Keyboard branding */}

                <div
                  className="
                    mb-5 flex flex-col
                    items-start gap-2 px-1
                    font-mono text-[11px]
                    uppercase tracking-wider
                    md:flex-row md:items-center
                    md:justify-between md:gap-3
                  "
                >
                  <span>THE ARCHIVE — MK. 01</span>

                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="
                        h-2 w-2 shrink-0 rounded-full
                        bg-[#38613c]
                        shadow-[0_0_5px_#38613c60]
                      "
                    />

                    Curiosity connected
                  </span>
                </div>

                {/* Filter keys
                    Mobile: 2 columns
                    Desktop: 4 columns
                */}

                <div
                  role="group"
                  aria-label="Filter archive"
                  className="
                    mb-4 grid
                    grid-cols-2 gap-3
                    md:grid-cols-4
                  "
                >
                  {archiveFilters.map(
                    ({ value, label, symbol }) => (
                      <KeyboardKey
                        key={value}
                        onClick={() => setFilter(value)}
                        aria-pressed={filter === value}
                        className={`
                          min-w-0
                          ${filter === value
                            ? "bg-[#ffc1d8]"
                            : "bg-[#f7f4eb]"
                          }
                        `}
                      >
                        <span className="mb-3 block font-mono text-xs">
                          {symbol}
                        </span>

                        <span
                          className="
                            flex flex-wrap items-center
                            justify-between gap-1
                            text-xs font-medium
                            sm:text-sm
                          "
                        >
                          {label}

                          <span className="font-mono text-xs">
                            {formatCount(
                              getCategoryCount(value)
                            )}
                          </span>
                        </span>
                      </KeyboardKey>
                    )
                  )}
                </div>

                {/* Project keys
                    Mobile: 1 full-width key per row
                    Desktop: 4 keys in a single row
                */}

                <div
                  className="
                    grid w-full min-w-0
                    grid-cols-1 gap-4
                    md:grid-cols-4 md:gap-3
                  "
                >
                  {archiveItems.map((item) => (
                    <ArchiveCard
                      key={item.id}
                      item={item}
                      disabled={
                        filter !== "All" &&
                        item.category !== filter
                      }
                      onClick={() => openStudy(item)}
                    />
                  ))}
                </div>

                {/* Bottom keyboard controls
                    Mobile: 4-column grid
                    Desktop: 8-column grid
                */}

                <div
                  className="
                    mt-4 grid
                    grid-cols-4 gap-3
                    md:grid-cols-8
                  "
                >
                  {/* Reset key */}

                  <KeyboardKey
                    onClick={resetFilter}
                    aria-label="Reset archive filter"
                    className="
                      col-span-1
                      min-w-0
                      bg-[#f7f4eb]
                    "
                  >
                    <span className="block text-2xl leading-none">
                      ⌘
                    </span>

                    <span className="mt-2 block text-xs">
                      reset
                    </span>
                  </KeyboardKey>

                  {/* Spacebar */}

                  <KeyboardKey
                    onClick={openRandomStudy}
                    disabled={filteredItems.length === 0}
                    className="
                      col-span-3
                      flex min-w-0 flex-col
                      items-center justify-center
                      bg-[#ffc1d8] text-center
                      md:col-span-5
                    "
                  >
                    <span
                      className="
                        text-base font-medium
                        tracking-tight
                        md:text-xl xl:text-2xl
                      "
                    >
                      a little space for surprise
                    </span>

                    <span className="mt-2 font-mono text-[11px]">
                      open a random study
                    </span>
                  </KeyboardKey>

                  {/* Enter key */}

                  <KeyboardKey
                    onClick={scrollToContact}
                    className="
                      col-span-4
                      flex min-w-0 items-center
                      justify-between gap-3
                      bg-[#f4ef65]
                      md:col-span-2
                    "
                  >
                    <span className="text-sm font-medium leading-tight">
                      Let’s make{" "}
                      <br className="hidden md:block" />
                      something
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-3xl"
                    >
                      ↵
                    </span>
                  </KeyboardKey>
                </div>

                {/* Keyboard status */}

                <div
                  className="
                    mt-6 flex flex-col
                    items-start gap-2 px-1
                    font-mono text-[10px]
                    text-[#49453f]
                    md:flex-row md:items-center
                    md:justify-between md:gap-3
                    md:text-[11px]
                  "
                >
                  <span>
                    DESIGNED TO EXPLORE. BUILT TO PLAY.
                  </span>

                  <span role="status">
                    {formatCount(filteredItems.length)} /{" "}
                    {formatCount(archiveItems.length)} KEYS ACTIVE
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section footer */}

          <footer
            className="
              mt-8 flex flex-col gap-3
              text-[11px] text-[#555]
              md:flex-row md:justify-between md:text-sm
            "
          >
            <span>
              Click a study key to open it. Tab + Enter works, too.
            </span>

            <span className="font-serif italic">
              Always a work in progress.
            </span>
          </footer>

          {/* Project dialog */}

          {/* Project dialog */}

          <dialog
            ref={dialogRef}
            onClose={() => setSelectedItem(null)}
            aria-labelledby="archive-dialog-title"
            className="
    fixed inset-0 m-auto
    max-h-[90dvh]
    w-[calc(100%-2rem)] max-w-3xl
    overflow-y-auto rounded-2xl
    border border-[#37332f]
    bg-[#f7f4eb]
    p-4 md:p-6
    text-[#181818]
    shadow-2xl
    backdrop:bg-black/50
    backdrop:backdrop-blur-sm
  "
          >
            {selectedItem && (
              <>
                {/* Dialog header */}

                <div className="mb-5 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase">
                    PROJECT / {formatCount(selectedItem.id)}
                  </span>

                  <KeyboardKey
                    onClick={closeStudy}
                    aria-label="Close project"
                    className="bg-[#ffc1d8]"
                  >
                    <span className="block text-xl leading-none">
                      ×
                    </span>
                  </KeyboardKey>
                </div>

                {/* Project screenshot */}

                <div
                  className="
          relative overflow-hidden
          rounded-xl border border-black/20
          p-3 md:p-6
        "
                  style={{
                    backgroundColor: selectedItem.color,
                  }}
                >
                  {/* Browser window */}

                  <div
                    className="
            overflow-hidden rounded-lg
            border border-black/15
            bg-white shadow-lg
          "
                  >
                    {/* Browser toolbar */}

                    <div
                      className="
              flex items-center gap-2
              border-b border-black/10
              bg-[#efefef] px-3 py-2
            "
                      aria-hidden="true"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#ff605c]" />
                      <span className="h-2 w-2 rounded-full bg-[#ffbd44]" />
                      <span className="h-2 w-2 rounded-full bg-[#00ca4e]" />

                      <span
                        className="
                ml-2 min-w-0 truncate
                font-mono text-[9px]
                text-[#666]
              "
                      >
                        {new URL(selectedItem.url).hostname}
                      </span>
                    </div>

                    {/* Actual website image */}

                    <div
                      className="
              relative aspect-4/3
              w-full overflow-hidden
              md:aspect-16/10
            "
                    >
                      <Image
                        src={selectedItem.image}
                        alt={`${selectedItem.title} website screenshot`}
                        fill
                        sizes="(max-width: 768px) 90vw, 700px"
                        className="object-cover"
                        style={{
                          objectPosition: selectedItem.imagePosition,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Project information */}

                <div className="mt-6">

                  <p className="font-mono text-xs uppercase text-[#666]">
                    {selectedItem.year && `${selectedItem.year} / `}
                    {selectedItem.type}
                    {" / "}
                    {selectedItem.category}
                  </p>

                  <h3
                    id="archive-dialog-title"
                    className="
            mt-3 text-3xl font-medium
            leading-tight tracking-tight
            md:text-4xl
          "
                  >
                    {selectedItem.title}
                  </h3>

                  <p
                    className="
            mt-4 text-sm leading-relaxed
            text-[#555] md:text-base
          "
                  >
                    {selectedItem.description}
                  </p>

                  {/* Website link */}

                  <a
                    href={selectedItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
            mt-6 flex w-full items-center
            justify-between gap-4
            rounded-lg border border-[#37332f]
            bg-[#f4ef65] px-4 py-4
            font-medium text-[#181818]
            no-underline
            shadow-[0_4px_0_#a49d90,0_5px_0_1px_#37332f]
            transition-transform
            hover:-translate-y-0.5
            active:translate-y-1
            active:shadow-none
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#fe0005]
          "
                  >
                    <span>
                      {selectedItem.type === "PROTOTYPE"
                        ? "Explore prototype"
                        : "Visit website"}
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-2xl leading-none"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              </>
            )}
          </dialog>
        </section>
      </div>
    </div>
  );
}

/* ========================================
   Archive header
======================================== */

function ArchiveHeader() {
  return (
    <header
      className="
        flex flex-col items-start gap-6
        md:flex-row md:flex-wrap
        md:items-end md:justify-between md:gap-8
      "
    >
      <div>
        <h2
          id="archive-heading"
          className="
            mt-6 text-4xl
            leading-[0.95] tracking-[-0.065em]
            sm:text-6xl md:text-7xl xl:text-8xl
          "
        >
          Small keys.
          <br />

          <span className=" text-[#fe0105]">
            Big possibilities.
          </span>
        </h2>
      </div>


    </header>
  );
}

/* ========================================
   Decorative keyboard cable
======================================== */

function KeyboardCable() {
  const cablePath =
    "M110 90V64c0-36 75 4 75-29S42 57 42 16V0";

  return (
    <svg
      viewBox="0 0 220 90"
      fill="none"
      aria-hidden="true"
      className="
        pointer-events-none absolute
        left-1/2 top-0 h-20 w-48
        -translate-x-1/2
      "
    >
      <path
        d={cablePath}
        stroke="#37332f"
        strokeWidth={9}
      />

      <path
        d={cablePath}
        stroke="#d1cbc0"
        strokeWidth={5}
      />
    </svg>
  );
}
