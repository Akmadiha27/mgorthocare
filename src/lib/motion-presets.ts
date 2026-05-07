/** Shared motion curves for a calm, confident clinical feel */

export const easeOutExpo = [0.16, 1, 0.3, 1] as const

export const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-12% 0px -8% 0px" },
  transition: { duration: 0.58, ease: easeOutExpo },
} as const

export const fadeScale = {
  initial: { opacity: 0, scale: 0.97 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: { duration: 0.65, ease: easeOutExpo },
} as const

export const staggerParent = {
  initial: {},
  whileInView: {},
  viewport: { once: true, margin: "-15% 0px" },
} as const

export const staggerItem = (i: number) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: i * 0.06, ease: easeOutExpo },
})
