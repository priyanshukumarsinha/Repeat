import { useEffect, type ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

// The frame of every page except the reader, which stays free of menus.
// "title" is the name on the browser tab.
export const Page = ({ title, children }: { title: string; children: ReactNode }) => {
  useEffect(() => {
    document.title = `${title} | Repeat`;
    return () => {
      document.title = "Repeat";
    };
  }, [title]);

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-8">
      <SiteHeader />
      <main className="flex-1 py-10">{children}</main>
      <SiteFooter />
    </div>
  );
};
