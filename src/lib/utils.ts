import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/* site.css @theme 中自定义的字号 token 需登记为 font-size，
   否则 tailwind-merge 会把 text-micro 当成颜色，与 text-accent 等冲突后被丢弃。 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["micro", "caption"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
