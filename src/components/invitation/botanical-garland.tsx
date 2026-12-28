/** Original flower artwork for the Botanical Garland design: drawn in code, so it stays sharp and needs no image files. */
const ring = (n: number, step = 360 / n, from = 0) => Array.from({ length: n }, (_, i) => from + i * step);

function Bloom({ x, y, r, outer, inner, heart, turn = 0 }: { x: number; y: number; r: number; outer: string; inner: string; heart: string; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${r / 50})`}>
      {ring(8).map((a) => (
        <path key={`o${a}`} d="M0 0C-22-14-24-44-6-52C0-48 4-48 9-52C24-42 21-14 0 0Z" transform={`rotate(${a})`} fill={outer} stroke={inner} strokeWidth=".8" strokeOpacity=".55" />
      ))}
      {ring(7, 360 / 7, 20).map((a) => (
        <path key={`m${a}`} d="M0 0C-16-10-17-30-4-36C1-33 4-33 7-35C17-29 15-10 0 0Z" transform={`rotate(${a})`} fill={inner} fillOpacity=".85" />
      ))}
      {ring(6, 60, 8).map((a) => (
        <path key={`i${a}`} d="M0 0C-9-6-9-17 0-21C9-17 9-6 0 0Z" transform={`rotate(${a})`} fill={outer} />
      ))}
      <circle r="7" fill={heart} />
      {ring(10).map((a) => <circle key={`s${a}`} cx="0" cy="-10" r="1.5" transform={`rotate(${a})`} fill={heart} />)}
    </g>
  );
}

function Leaf({ x, y, s, turn, fill }: { x: number; y: number; s: number; turn: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <path d="M0 0C-17 16-17 46 0 72C17 46 17 16 0 0Z" fill={fill} />
      <path d="M0 4V66M0 20L-8 28M0 20L8 28M0 34L-9 43M0 34L9 43M0 48L-6 55M0 48L6 55" stroke="#f3e6d2" strokeOpacity=".35" strokeWidth="1" fill="none" />
    </g>
  );
}

function Trail({ x, y, h, color }: { x: number; y: number; h: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0C6 ${h * 0.3}-6 ${h * 0.6} 0 ${h}`} stroke="#66713f" strokeWidth="1.6" fill="none" />
      {Array.from({ length: Math.floor(h / 9) }, (_, i) => (
        <circle key={i} cx={i % 2 ? 4 : -4} cy={10 + i * 9} r={Math.max(1.8, 4.6 - i * 0.28)} fill={color} />
      ))}
    </g>
  );
}

export function BotanicalGarland({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 800 210" overflow="visible" className={className} style={flip ? { transform: "scaleY(-1)" } : undefined} aria-hidden="true" preserveAspectRatio="xMidYMin slice">
      {[[20, 20, 1.5, 8], [70, 40, 1.2, 28], [130, 10, 1.5, -14], [205, 20, 1.3, 16], [270, 4, 1.25, -22], [330, 8, 1, 12], [400, 0, 1, -4], [470, 6, 1.05, -16], [535, 6, 1.3, 20], [600, 20, 1.35, -14], [670, 14, 1.5, 12], [735, 34, 1.25, -30], [785, 16, 1.6, -6]].map(([x, y, s, t], i) => (
        <Leaf key={i} x={x} y={y} s={s} turn={t} fill={["#4c5a35", "#6d7746", "#3d4a30"][i % 3]} />
      ))}
      <Trail x={48} y={92} h={104} color="#8a4a52" /><Trail x={176} y={70} h={82} color="#b98a3c" /><Trail x={322} y={40} h={54} color="#8a4a52" />
      <Trail x={488} y={40} h={54} color="#b98a3c" /><Trail x={630} y={74} h={82} color="#8a4a52" /><Trail x={756} y={92} h={104} color="#b98a3c" />
      <Bloom x={20} y={34} r={58} outer="#7c3a4b" inner="#5a2535" heart="#d9b25f" turn={12} />
      <Bloom x={122} y={26} r={52} outer="#e3bd77" inner="#c8974a" heart="#6d3b2b" />
      <Bloom x={214} y={12} r={42} outer="#d98f78" inner="#b9654f" heart="#f0d28e" turn={20} />
      <Bloom x={292} y={0} r={34} outer="#f0dcc0" inner="#dcb98c" heart="#a8653f" />
      <Bloom x={400} y={-14} r={40} outer="#7c3a4b" inner="#5a2535" heart="#d9b25f" />
      <Bloom x={510} y={0} r={34} outer="#e3bd77" inner="#c8974a" heart="#6d3b2b" turn={14} />
      <Bloom x={588} y={12} r={43} outer="#f0dcc0" inner="#dcb98c" heart="#a8653f" turn={8} />
      <Bloom x={684} y={26} r={52} outer="#d98f78" inner="#b9654f" heart="#f0d28e" />
      <Bloom x={782} y={34} r={58} outer="#7c3a4b" inner="#5a2535" heart="#d9b25f" turn={30} />
    </svg>
  );
}
