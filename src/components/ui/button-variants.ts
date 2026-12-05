import { cva } from "class-variance-authority"

// Tessera button (DESIGN.md §4): h 34, radius 6, 13.5px/500, 7px gap, no shadow.
//   main = primary (ink in light, lime in dark) · line = outlined · text = quiet
//   sizes: default (34) · sm (28) · icon (34×34) · icon-sm (28×28). Icon-only buttons need aria-label.
export const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-[7px] rounded-sm border border-transparent text-[13.5px] leading-none font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-neg [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        main: "bg-btn text-btn-text hover:bg-btn-hover",
        line: "border-line-strong bg-transparent text-ink hover:bg-sunken aria-expanded:bg-sunken",
        text: "bg-transparent text-ink-2 hover:bg-sunken hover:text-ink aria-expanded:bg-sunken aria-expanded:text-ink",
      },
      size: {
        default: "h-[34px] px-3.5",
        sm: "h-7 gap-1.5 px-2.5 text-[12.5px] [&_svg:not([class*='size-'])]:size-3.5",
        icon: "size-[34px]",
        "icon-sm": "size-7 [&_svg:not([class*='size-'])]:size-3.5",
      },
    },
    defaultVariants: {
      variant: "main",
      size: "default",
    },
  }
)
