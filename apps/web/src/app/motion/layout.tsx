import { routeTitles } from "@/lib/routeTitles";
import { motionCount } from "@/lib/catalog";
export const metadata = {
  title: routeTitles["/motion"],
  description: `Replay ${motionCount} animated SVG icons with CSS motion and reduced motion support.`,
  alternates: { canonical: "/motion" },
};

export default function Layout({children}: {children: React.ReactNode}) {
  return children;
}
