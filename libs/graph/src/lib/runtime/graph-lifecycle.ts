export function stopGraphAnimationFrame(frame: number | null): null {
  if (frame !== null) cancelAnimationFrame(frame);
  return null;
}
