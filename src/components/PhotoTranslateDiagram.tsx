interface PhotoTranslateDiagramProps {
  alt: string;
}

export function PhotoTranslateDiagram({ alt }: PhotoTranslateDiagramProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center bg-surface p-4 sm:p-5"
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 420 220"
        className="h-full w-full max-w-[540px] text-foreground"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle architectural frame */}
        <rect
          x="10"
          y="14"
          width="400"
          height="192"
          rx="10"
          className="fill-card stroke-border"
          strokeWidth="1.25"
        />

        {/* Top bar */}
        <line
          x1="10"
          y1="44"
          x2="410"
          y2="44"
          className="stroke-border"
          strokeWidth="1"
        />
        <circle cx="28" cy="29" r="3.5" className="fill-border-strong" />
        <circle cx="40" cy="29" r="3.5" className="fill-border-strong" />
        <circle cx="52" cy="29" r="3.5" className="fill-border-strong" />
        <text
          x="70"
          y="33"
          className="fill-muted-foreground font-mono text-[10px]"
        >
          ONNX · LaMa · HarfBuzz Pipeline
        </text>

        {/* Left panel: Source bubble */}
        <rect
          x="26"
          y="60"
          width="112"
          height="128"
          rx="6"
          className="fill-surface stroke-border"
          strokeWidth="1"
        />
        <rect
          x="38"
          y="74"
          width="88"
          height="46"
          rx="20"
          className="fill-card stroke-accent/60"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
        <line
          x1="56"
          y1="91"
          x2="108"
          y2="91"
          className="stroke-muted-foreground/60"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="64"
          y1="103"
          x2="100"
          y2="103"
          className="stroke-muted-foreground/40"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text
          x="82"
          y="174"
          textAnchor="middle"
          className="fill-muted-foreground font-mono text-[9.5px]"
        >
          DETECT + OCR
        </text>

        {/* Connector 1 */}
        <path
          d="M144 124H162"
          className="stroke-accent"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M158 120L163 124L158 128"
          className="stroke-accent"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Middle panel: Mask + Inpaint */}
        <rect
          x="168"
          y="60"
          width="84"
          height="128"
          rx="6"
          className="fill-accent-soft/60 stroke-accent/40"
          strokeWidth="1"
        />
        <rect
          x="182"
          y="78"
          width="56"
          height="38"
          rx="16"
          className="fill-accent/20 stroke-accent"
          strokeWidth="1.25"
        />
        <text
          x="210"
          y="101"
          textAnchor="middle"
          className="fill-accent-text font-mono text-[10px] font-semibold"
        >
          LaMa
        </text>
        <text
          x="210"
          y="174"
          textAnchor="middle"
          className="fill-accent-text font-mono text-[9.5px]"
        >
          INPAINT
        </text>

        {/* Connector 2 */}
        <path
          d="M258 124H276"
          className="stroke-accent"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M272 120L277 124L272 128"
          className="stroke-accent"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right panel: Typeset output */}
        <rect
          x="282"
          y="60"
          width="112"
          height="128"
          rx="6"
          className="fill-surface stroke-border"
          strokeWidth="1"
        />
        <rect
          x="294"
          y="74"
          width="88"
          height="46"
          rx="20"
          className="fill-card stroke-border-strong"
          strokeWidth="1.25"
        />
        <line
          x1="310"
          y1="91"
          x2="366"
          y2="91"
          className="stroke-foreground"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="318"
          y1="103"
          x2="358"
          y2="103"
          className="stroke-foreground/70"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text
          x="338"
          y="174"
          textAnchor="middle"
          className="fill-muted-foreground font-mono text-[9.5px]"
        >
          TYPESET
        </text>
      </svg>
    </div>
  );
}
