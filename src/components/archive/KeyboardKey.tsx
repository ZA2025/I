import type { ComponentPropsWithoutRef } from "react";

type KeyboardKeyProps = ComponentPropsWithoutRef<"button">;

export default function KeyboardKey({
  children,
  className = "",
  type = "button",
  ...props
}: KeyboardKeyProps) {
  return (
    <button
      {...props}
      type={type}
      className={`
        relative min-w-0
        rounded-lg md:rounded-[10px]
        border border-solid border-[#37332f]
        p-2.5 md:p-3
        text-left text-[#181818]

        shadow-[0_5px_0_#a49d90,0_6px_0_1px_#37332f]

        transition-[translate,box-shadow,opacity,background-color]
        duration-150

        enabled:cursor-pointer
        enabled:hover:-translate-y-0.5
        enabled:active:translate-y-1.25
        enabled:active:shadow-none

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#fe0105]

        disabled:cursor-not-allowed
        disabled:opacity-40

        motion-reduce:transition-none

        ${className}
      `}
    >
      {children}
    </button>
  );
}
