interface BotanicalBranchProps {
  className?: string
}

export function BotanicalBranch({ className = '' }: BotanicalBranchProps) {
  return (
    <svg
      viewBox="0 0 160 280"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M80 272C82 210 77 130 81 16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M80 236C55 228 40 208 37 184C63 192 76 212 80 236Z"
        fill="currentColor"
      />
      <path
        d="M82 214C105 206 120 187 124 163C98 170 85 190 82 214Z"
        fill="currentColor"
      />
      <path
        d="M79 186C55 178 41 159 38 135C63 143 75 162 79 186Z"
        fill="currentColor"
      />
      <path
        d="M82 160C104 152 118 133 121 110C96 117 84 136 82 160Z"
        fill="currentColor"
      />
      <path
        d="M80 132C60 124 48 108 45 88C67 95 77 111 80 132Z"
        fill="currentColor"
      />
      <path
        d="M82 106C100 99 112 83 115 64C94 70 84 86 82 106Z"
        fill="currentColor"
      />
      <path
        d="M81 62C70 52 68 38 72 25C84 33 86 47 81 62Z"
        fill="currentColor"
      />
    </svg>
  )
}
