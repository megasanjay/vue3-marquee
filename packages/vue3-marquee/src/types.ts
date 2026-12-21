export interface MarqueeProps {
  vertical: boolean
  direction: 'normal' | 'reverse'
  duration: number
  delay: number
  loop: number
  clone: boolean
  animateOnOverflowOnly: boolean
  gradient: boolean
  gradientColor: any
  gradientWidth: string
  gradientLength: string
  gradientMode: 'overlay' | 'mask'
  pauseOnHover: boolean
  pauseOnClick: boolean
  pauseOnReducedMotion: boolean
  pause: boolean
}
