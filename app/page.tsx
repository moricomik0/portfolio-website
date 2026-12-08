function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 90" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="heartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e873d6" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
      </defs>
      <path
        d="M50 85 C10 55 2 30 18 15 C32 3 46 10 50 22 C54 10 68 3 82 15 C98 30 90 55 50 85Z"
        fill="url(#heartGrad)"
        stroke="#000"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="bg-home relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4">
      <Heart className="absolute left-[8%] top-[12%] w-28 drop-shadow-lg md:w-36" />
      <Heart className="absolute bottom-[10%] right-[8%] w-28 drop-shadow-lg md:w-36" />

      <div className="oval-title relative !rounded-[50%] px-10 py-14 text-center md:px-24 md:py-20">
        <h1 className="outline-text text-5xl font-black leading-tight md:text-7xl">
          MY PERSONAL
          <br />
          PORTFOLIO
        </h1>
        <p className="outline-text mt-3 text-lg font-bold tracking-widest">MADE BY MIKO MORICO</p>
      </div>
    </div>
  );
}
