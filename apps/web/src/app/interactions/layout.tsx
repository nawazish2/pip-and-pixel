import { routeTitles } from "@/lib/routeTitles";
export const metadata = {
  title: routeTitles["/interactions"],
  description: "Try interactive React components and copy the code for your interface.",
  alternates: { canonical: "/interactions" },
};

export default function Layout({children}: {children: React.ReactNode}) {
  return children;
}
