export default function Preview({ slug, color }: { slug: string; color: string }) {
  const y = [30, 75, 120];
  return (
    <svg viewBox="0 0 300 150" className="w-full" role="img" aria-label={`${slug} illustration`} style={{ background: `color-mix(in srgb, ${color} 16%, var(--card))` }}>
      {slug === "loggrid" && <>{y.map((v, i) => <g key={v}>
        <path d={`M50 ${v}L230 75`} stroke={color} opacity=".3" /><circle cx="50" cy={v} r="12" fill={color} />
        <rect className="move" style={{ animationDelay: `${i}s` }} x="80" y={v + (75 - v) * 0.25} width="10" height="6" fill="#E8916B" />
      </g>)}<rect x="230" y="45" width="40" height="60" rx="8" fill={color} /></>}
      {slug === "gopulse" && <><path className="beat" d="M20 90H100l15-45 25 80 20-55 10 20h110" fill="none" stroke={color} strokeWidth="5" />
        {["#4FB39A", "#4FB39A", "#E8916B"].map((c, i) => <circle key={i} className="beat" style={{ animationDelay: `${i * 0.6}s` }} cx={30 + i * 25} cy="25" r="7" fill={c} />)}</>}
      {slug === "cellinsight" && [[70, 50, 30], [160, 80, 38], [240, 45, 24]].map(([x, cy, r], i) =>
        <g key={x} className="float" style={{ animationDelay: `-${i * 2}s` }}><circle cx={x} cy={cy} r={r} fill="#A8DCCF" /><circle cx={x + 5} cy={cy - 3} r={r / 2} fill="#8B6BBF" /></g>)}
      {slug === "fakenewsbot" && <><rect x="80" y="15" width="140" height="120" rx="6" fill="var(--bg)" stroke="var(--line)" />
        {[35, 55, 70, 85, 100].map((v, i) => <rect key={v} x="95" y={v} width={i ? 110 - i * 8 : 80} height={i ? 5 : 10} fill="var(--fg)" opacity=".6" />)}
        <rect className="scan" x="72" y="45" width="156" height="4" fill="#E8916B" /></>}
    </svg>
  );
}
