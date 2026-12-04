
"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import LikeButton from "@/components/LikeButton/LikeButton";

type MenuIconKind = "profile" | "archive" | "contact" | "lamp" | "barcode";

function MenuIcon({ kind }: { kind: MenuIconKind }) {
  if (kind === "profile") {
    return (
      <svg viewBox="0 0 128 185" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">

        <path d="M7 184 C7 145 12 125 18 98 C23 62 31 28 56 22 C62 18 65 20 67 23 C74 17 86 20 94 29 C110 47 113 78 117 105 C122 133 125 155 125 184" />
        <path d="M12 142 C17 106 21 70 38 44 C45 32 56 29 64 33" />
        <path d="M116 142 C111 101 108 67 91 44 C83 32 73 29 67 33" />
        <path d="M24 94 C29 66 45 48 64 39" />
        <path d="M104 94 C98 66 82 48 72 39" />
        <path d="M33 63 C34 91 42 108 64 109 C86 108 94 91 95 63" />
        <path d="M33 63 C28 63 27 69 30 77" />
        <path d="M95 63 C100 63 101 69 98 77" />
        
         
        <path d="M33 67 C39 63 52 63 60 66 L60 78 C59 87 54 92 46 92 C37 92 34 85 33 76 Z" />
        <path d="M68 66 C76 63 89 63 95 67 L95 76 C94 85 91 92 82 92 C74 92 69 87 68 78 Z" />
        <path d="M60 69 C63 67 65 67 68 69" />
        <path d="M39 59 Q47 54 55 59" />
        <path d="M74 59 Q82 54 90 59" />
        <path d="M66 78 Q69 83 65 85" />
        <path d="M57 91 Q65 97 74 91" />

        <path d="M52 106 L52 119 C52 130 43 133 34 137" />
        <path d="M76 106 L76 119 C76 130 85 133 94 137" />


        <path d="M34 137 C45 151 82 151 94 137" />
        <path d="M39 134 C51 148 77 148 89 134" />


        <path d="M34 137 C17 144 11 151 9 184" />
        <path d="M94 137 C111 144 117 151 119 184" />
        <path d="M30 145 C20 155 19 169 21 184" />
        <path d="M98 145 C108 155 109 169 107 184" />
      </svg>

    );
  }
  if (kind === "barcode") {
    return (
      <Image
          src="/images/barcode.png"
          width={100}
          height={100}
          alt="barcode"
          loading="eager"
      />  
    );
  }

  // if (kind === "work") {
  //   return (
  //     <svg viewBox="0 0 92 72" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
  //       <rect x="17" y="7" width="58" height="43" rx="2.5" />
  //       <path d="M21 11h50v35H21z" />
  //       <path d="M12 55h68l5 7a2 2 0 0 1-2 3H9a2 2 0 0 1-2-3z" />
  //       <path d="M37 55h18" />
  //     </svg>
  //   );
  // }

  if (kind === "archive") {
    return (
      <svg viewBox="0 0 92 72" aria-hidden="true">
        <rect x="8" y="7" width="76" height="18" rx="2" />
        <path d="M12 25v38a2 2 0 0 0 2 2h64a2 2 0 0 0 2-2V25" />
        <rect x="34" y="36" width="24" height="9" rx="4.5" />
      </svg>
    );
  }

  // if (kind === "notes") {
  //   return (
  //     <svg viewBox="0 0 92 72" aria-hidden="true">
  //       <path d="M13 13h66v43H50L36 67l3-11H13V13Z" />
  //       <path d="M24 27h44M24 36h35M24 45h40" />
  //     </svg>
  //   );
  // }

  if (kind === "lamp") {
    return (
      <svg
        viewBox="0 0 92 86"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          className="lamp-bulb"
          d="M46 15
            C31.5 15 23 26 23 38
            C23 48 28 55 34 60
            C36 62 36 64 36 68
            L36 70
            Q36 72 39 72
            L53 72
            Q56 72 56 70
            L56 68
            C56 64 56 62 58 60
            C64 55 69 48 69 38
            C69 26 60.5 15 46 15 Z"
        />
  
        <path
          d="M40 44
            C35 38 34 40 35 43
            C36 46 40 46 46 46
            C52 46 56 46 57 43
            C58 40 55 38 52 40
            C49 42 48 46 48 46"
        />
  
        <path d="M40 44 Q43 55 43 72" />
        <path d="M52 44 Q49 55 49 72" />
  
        <path d="M36 72 Q34 72 34 75 Q34 78 37 78 L55 78 Q58 78 58 75 Q58 72 55 72" />
        <path d="M37 78 Q34 78 35 81 Q35 83 38 83 L54 83 Q57 83 57 81 Q58 78 54 78" />
        <path d="M39 83 Q38 83 39 85 Q40 86 42 86 L50 86 Q52 86 53 85 L54 83" />
  
        <g className="lamp-rays">
          <path d="M46 2 L46 10" />
          <path d="M21 12 L27 18" />
          <path d="M71 12 L65 18" />
          <path d="M10 38 L18 38" />
          <path d="M74 38 L82 38" />
          <path d="M21 59 L27 53" />
          <path d="M71 59 L65 53" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 92 72" aria-hidden="true">
      <path d="m8 44 75-29-26 50-15-18L8 44Z" />
      <path d="m42 47 41-32-50 25M42 47l-2 15 10-9" />
    </svg>
  );
}

const menuItems = [
  {
    label: "About",
    href: "#about",
    icon: "profile",
    className: "menu-about",
  },
  {
    label: "Barcode",
    href: "#barcode",
    icon: "barcode",
    className: "menu-barcode",
  },
  // {
  //   label: "Work",
  //   href: "#work",
  //   icon: "work",
  //   className: "menu-work",
  // },
  {
    label: "Archive",
    href: "#archive",
    icon: "archive",
    className: "menu-archive",
  },
  // {
  //   label: "Notes",
  //   href: "#about",
  //   icon: "notes",
  //   className: "menu-notes",
  // },
  {
    label: "Contact",
    href: "#contact",
    icon: "contact",
    className: "menu-contact",
  },
] as const;

export default function Nav() {
  const [lampOn, setLampOn] = useState(false);
  const [isFloating, setIsFloating] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.colourMode =
      lampOn ? "on" : "off";
  }, [lampOn]);

  useEffect(() => {
    const handleScroll = () => {
      setIsFloating(window.scrollY > 200);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleLamp = () => {
    setLampOn((previous) => !previous);
  };

  const lampButton = (floating = false) => (
    <button
      type="button"
      className={[
        "menu-object",
        "menu-lamp",
        lampOn ? "lamp-on" : "lamp-off",
        floating ? "lamp-floating" : "",
        !floating && isFloating ? "lamp-hidden" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={toggleLamp}
      aria-pressed={lampOn}
      aria-label="Website colours"
      title={
        lampOn
          ? "Switch off the colours"
          : "Switch on the colours"
      }
    >
      <span className="menu-label">LAMP</span>

      <MenuIcon kind="lamp" />

      <span className="lamp-status" aria-hidden="true">
        {lampOn ? "ON" : "OFF"}
      </span>
    </button>
  );

  return (
    <>
      <nav
        className="illustrated-menu"
        aria-label="Portfolio menu"
      >
        {menuItems.map((item, index) => (
          <a
            className={`menu-object ${item.className}`}
            href={item.href}
            key={item.label}
          >
            <span className="menu-label">
              {`{${String.fromCharCode(65 + index)}} ${item.label.toUpperCase()}`}
            </span>

            <MenuIcon kind={item.icon} />
          </a>
        ))}

        {lampButton()}
        
        <LikeButton isFloating={mounted && isFloating} />
      </nav>

      {mounted &&
        isFloating &&
        createPortal(lampButton(true), document.body)}
    </>
  );
}
