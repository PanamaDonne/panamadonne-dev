"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

function scrollToForm() {
  const start = document.getElementById("start");
  if (!start) return false;
  start.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

export function ContactLink() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/" && window.location.hash === "#start") {
      scrollToForm();
    }
  }, [pathname]);

  return (
    <Link
      href="/#start"
      scroll={false}
      className={cn(buttonVariants(), "h-12 px-5 text-base")}
      onClick={(event) => {
        if (!scrollToForm()) return;
        event.preventDefault();
        if (window.location.hash !== "#start") {
          window.history.pushState(null, "", "/#start");
        }
      }}
    >
      Contact me
    </Link>
  );
}
