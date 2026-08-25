import type { ThematicArea } from "@/lib/types";
import { mediaUrl } from "@/lib/media";

/**
 * Project cards used to carry stock photography with the project code burned
 * into the pixels — which only matched three records and contradicted every
 * other one. Until per-project photography exists, a project is identified by
 * its thematic area colour, that area's icon and its code set in real text.
 */
export default function ProjectVisual({
  code,
  area,
  size = "card",
}: {
  code: string;
  area?: ThematicArea;
  size?: "card" | "banner";
}) {
  const height = size === "banner" ? "h-[150px] sm:h-[190px]" : "h-[104px]";
  const iconSize = size === "banner" ? "h-14 w-14" : "h-10 w-10";

  return (
    <div
      className={`flex ${height} items-center justify-between gap-4 px-5`}
      style={{ backgroundColor: area?.surface ?? "#EEF1F5" }}
    >
      <span
        className={size === "banner" ? "text-[20px] font-semibold tabular" : "text-[15px] font-semibold tabular"}
        style={{ color: area?.accent ?? "#10233a" }}
      >
        {code}
      </span>
      {area ? (
        <img src={mediaUrl(area.icon)} alt="" aria-hidden className={`${iconSize} object-contain`} />
      ) : null}
    </div>
  );
}
