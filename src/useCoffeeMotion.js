import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useCoffeeMotion(root) {
  useEffect(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({
        lerp: 0.075,
        smoothWheel: true,
        syncTouch: false,
        anchors: { offset: -125 },
      })
      const tick = (seconds) => lenis.raf(seconds * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)

      const context = gsap.context(() => {
        gsap.from('.hero-content > div', {
          y: 16, opacity: 0, duration: 0.85, ease: 'power2.out',
        })
        gsap.utils.toArray('[data-reveal]').forEach((element) => {
          gsap.from(element, {
            y: 18, opacity: 0, duration: 0.7, ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 94%', once: true },
          })
        })
        gsap.fromTo('.hero-photo img', { scale: 1.08, yPercent: -3 }, {
          yPercent: 3, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
        })
      }, root)

      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)
      return () => {
        window.removeEventListener('load', refresh)
        context.revert()
        gsap.ticker.remove(tick)
        lenis.off('scroll', ScrollTrigger.update)
        lenis.destroy()
      }
    })

    return () => media.revert()
  }, [root])
}
