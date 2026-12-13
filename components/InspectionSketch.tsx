export function InspectionSketch({ labelled = false }: { labelled?: boolean }) {
  return (
    <svg className="inspection-sketch" viewBox="0 0 440 240" aria-hidden="true">
      <path d="M24 155 211 100 415 158 229 222Z" fill="#1b2631" stroke="#394450" />
      <g stroke="#81919b" strokeLinejoin="round">
        <path d="M35 44 218 98 218 205 35 151Z" fill="#445562" />
        <path d="M218 98 405 43 405 150 218 205Z" fill="#2d404c" />
        <path d="m35 44 9-4 174 51 178-52 9 4-187 55Z" fill="#71818a" />
      </g>
      <g stroke="#a8b7c1" opacity=".24" fill="none">
        <path d="m35 80 183 54 187-55m-370 10 183 54 187-55M96 62v107m61-89v107m123-107v107m63-126v107" />
      </g>
      <path d="m92 82 24 14 15-1 21 16 17-2 16 17 14-1 19 16 16-10 12 1 11-13 17 2 19-16 12 1 18-13" fill="none" stroke="#ffc57d" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
      <g fill="#ffd9a6"><circle cx="92" cy="82" r="4"/><circle cx="218" cy="141" r="4"/><circle cx="323" cy="93" r="4"/></g>
      {labelled && <g fontFamily="monospace" fontSize="14" fill="#dee6ec">
        <text x="56" y="139">W-01</text><text x="340" y="145">W-02</text>
        <path d="M323 93 340 60V30" stroke="#ffc57d" fill="none" />
        <text x="316" y="24" fill="#ffd9a6">C-07</text>
      </g>}
    </svg>
  );
}
