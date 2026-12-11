function AppleLogo({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0" fill="white">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.037 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zm3.21-2.937c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.817-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.56-1.701z" />
    </svg>
  );
}

export function AppStoreBadge() {
  return (
    <div
      aria-disabled="true"
      className="relative flex cursor-not-allowed items-center gap-2.5 overflow-hidden rounded-xl bg-black px-4 py-2.5 text-white opacity-60 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)]"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(90deg, #ff3b30 0%, #ff9500 20%, #ffcc00 40%, #34c759 55%, #00c7be 70%, #0a84ff 85%, #af52de 100%)",
          opacity: 0.22,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[6] rounded-xl"
        style={{
          boxShadow:
            "inset 0 0 6px 2px rgba(0,0,0,0.4), inset 0 0 16px 6px rgba(0,0,0,0.5)",
        }}
      />
      <div className="relative z-10">
        <AppleLogo size={26} />
      </div>
      <div className="relative z-10 flex flex-col items-start leading-none">
        <span className="text-[10px] font-normal tracking-wide">Coming soon to the</span>
        <span className="font-heading text-xl font-semibold tracking-tight">Mac App Store</span>
      </div>
    </div>
  );
}

// Live version, for when the app is actually released on the Mac App Store:
//
// export function AppStoreBadge() {
//   return (
//     <a
//       href="#"
//       className="relative flex items-center gap-2.5 overflow-hidden rounded-xl bg-black px-4 py-2.5 text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] transition-transform hover:scale-[1.02]"
//     >
//       <div
//         className="pointer-events-none absolute inset-0 z-0"
//         style={{
//           background:
//             "linear-gradient(90deg, #ff3b30 0%, #ff9500 20%, #ffcc00 40%, #34c759 55%, #00c7be 70%, #0a84ff 85%, #af52de 100%)",
//           opacity: 0.22,
//         }}
//       />
//       <div
//         className="pointer-events-none absolute inset-0 z-[6] rounded-xl"
//         style={{
//           boxShadow:
//             "inset 0 0 6px 2px rgba(0,0,0,0.4), inset 0 0 16px 6px rgba(0,0,0,0.5)",
//         }}
//       />
//       <div className="relative z-10">
//         <AppleLogo size={26} />
//       </div>
//       <div className="relative z-10 flex flex-col items-start leading-none">
//         <span className="text-[10px] font-normal tracking-wide">Download on the</span>
//         <span className="font-heading text-xl font-semibold tracking-tight">Mac App Store</span>
//       </div>
//     </a>
//   );
// }
