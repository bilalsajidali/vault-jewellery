import { site } from "@/lib/site";

/**
 * The measurement rail down the left edge. It is a ring gauge: ticks at fixed
 * intervals and a straw mark that travels with --page, so how far you are down
 * a page is read the same way a size is read off a stick. Wide screens only —
 * below 1320px there is no room for it beside the content.
 */
export default function Rail() {
  return (
    <div className="railbar" aria-hidden="true">
      <div className="railbar-ticks" />
      <div className="railbar-mark" />
      <span className="railbar-stamp">{site.hallmark}</span>
    </div>
  );
}
