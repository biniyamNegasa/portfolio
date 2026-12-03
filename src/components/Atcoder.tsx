import Image from "next/image";
import { cn } from "@/lib/utils";

export function Atcoder({ className }: { className?: string }) {
  return (
    <Image
      src="/atcoder.svg"
      alt=""
      aria-hidden="true"
      width={24}
      height={24}
      className={cn("dark:invert", className)}
    />
  );
}
