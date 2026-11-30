// Refined micro-spark particle effect (Monochrome & deep slate accent)
export function launchConfetti() {
  const colors = ['#18181B', '#3F3F46', '#71717A', '#4F46E5', '#A1A1AA'];
  const pieces = 36;

  for (let i = 0; i < pieces; i++) {
    const piece = document.createElement('div');
    const size = Math.random() * 6 + 3;
    piece.style.cssText = `
      position: fixed;
      width: ${size}px;
      height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}%;
      top: -12px;
      border-radius: ${Math.random() > 0.5 ? '9999px' : '1px'};
      animation: confettiFall ${Math.random() * 1.2 + 0.8}s cubic-bezier(0.25, 1, 0.5, 1) forwards;
      z-index: 9999;
      pointer-events: none;
      opacity: 0.85;
    `;
    document.body.appendChild(piece);

    setTimeout(() => {
      if (piece.parentNode) piece.parentNode.removeChild(piece);
    }, 2200);
  }
}

export function Confetti() {
  return null;
}
