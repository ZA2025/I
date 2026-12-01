import KeyboardKey from "./KeyboardKey";
import ArchiveArt from "./ArchiveArt";

import {
  formatCount,
  type ArchiveItem,
} from "./archive.data";

type ArchiveCardProps = {
  item: ArchiveItem;
  disabled?: boolean;
  onClick: () => void;
};

export default function ArchiveCard({
  item,
  disabled = false,
  onClick,
}: ArchiveCardProps) {
  return (
    <KeyboardKey
      disabled={disabled}
      onClick={onClick}
      aria-label={`Open ${item.title}`}
      className="group flex h-full flex-col bg-[#f7f4eb] p-3"
    >
      {/* Key number */}
      <span className="flex w-full items-center justify-between font-mono text-xs">
        <span>{formatCount(item.id)}</span>
        <span aria-hidden="true">↗</span>
      </span>

      {/* Project artwork */}
      <span
        className="
          my-3 block aspect-[1.43] w-full
          overflow-hidden rounded-[5px]
          border border-black/20
          group-disabled:grayscale
        "
        style={{ backgroundColor: item.color }}
      >
        <ArchiveArt index={item.artIndex} />
      </span>

      {/* Project title */}
      <span className="text-sm font-medium leading-tight tracking-tight xl:text-lg">
        {item.title}
      </span>

      {/* Project metadata */}
      <span className="mt-auto block pt-4 font-mono text-[11px]">
        {item.year} / {item.type}
      </span>
    </KeyboardKey>
  );
}
