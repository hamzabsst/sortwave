import React from 'react'

const paths = {
  Visualizer:'M4 20V10 M10 20V4 M16 20V13 M22 20V7',
  Compare:'M8 4H4v16h4 M16 4h4v16h-4 M12 2v20',
  Algorithms:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  Shuffle:'M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-4m4-5q2-3 5-3h2m-3-3 3 3-3 3',
  Custom:'M4 6h5m4 0h7M4 12h10m4 0h2M4 18h3m4 0h9M11 4v4m5 2v4m-7 2v4',
  Moon:'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
  Sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  Keyboard:'M3 5h18q1 0 1 1v12H2V6q0-1 1-1M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M9 15h6',
  Down:'m6 9 6 6 6-6',
  Play:'M7 4v16l13-8Z',Pause:'M6 5h4v14H6zM15 5h4v14h-4z',
  Previous:'M5 5v14M19 5 9 12l10 7Z',Next:'M19 5v14M5 5l10 7-10 7Z',
  Reset:'M3 4v6h6M3.5 10a9 9 0 1 1 2 8',
  End:'M4 5l8 7-8 7Zm9 0 8 7-8 7Z',
  Code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  Stats:'M3 13h4l3-9 4 16 3-9h4',
  Close:'M6 6l12 12M6 18 18 6',
  Copy:'M9 9h11v12H9zM15 6V3H4v12h2',
  Check:'M4 12l5 5L20 6',
  Layers:'m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5'
}
export default function Icon({name,size=19}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={['Play','Pause'].includes(name)?'currentColor':'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>
}
