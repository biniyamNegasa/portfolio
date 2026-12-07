import Image from "next/image";
import { cn } from "@/lib/utils";

export function Atcoder({ className }: { className?: string }) {
  return (
    <Image
      src="/atcoder.svg"
      alt=""
      aria-hidden="true"
      width={450}
      height={381}
      className={cn(className, "w-auto dark:invert")}
    />
  );
}
