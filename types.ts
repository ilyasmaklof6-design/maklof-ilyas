export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
}

export interface GlitchTextProps {
  text: string;
  subText?: string;
  trigger: boolean;
  className?: string;
}
