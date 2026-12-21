<template>
  <div
    v-if="ready"
    class="vue3-marquee"
    :class="{
      vertical: vertical,
      horizontal: !vertical,
      'gradient-mask': showGradientMask,
    }"
    :style="getCurrentStyle"
    :key="componentKey"
    @mouseenter="hoverStarted"
    @mouseleave="hoverEnded"
    @mousedown="mouseDown"
    @mouseup="mouseUp"
    @focusin="focusStarted"
    @focusout="focusEnded"
  >
    <div
      class="transparent-overlay"
      ref="marqueeOverlayContainer"
      :aria-hidden="true"
    ></div>

    <div
      v-if="showGradient"
      :aria-hidden="true"
      class="overlay"
      :class="{ vertical: vertical, horizontal: !vertical }"
    ></div>

    <div
      class="marquee"
      ref="marqueeContent"
      @animationiteration.self="loopCompleted"
      @animationend.self="loopCompleted"
    >
      <slot></slot>
    </div>

    <div
      :aria-hidden="true"
      class="marquee"
      v-if="
        !animateOnOverflowOnly ||
        (animateOnOverflowOnly && !animateOnOverflowPause)
      "
    >
      <slot></slot>
    </div>

    <div
      :aria-hidden="true"
      class="marquee cloned"
      v-for="num in cloneAmount"
      :key="num"
    >
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts">
import {
  ref,
  onMounted,
  onUpdated,
  onBeforeUnmount,
  computed,
  watch,
  defineComponent,
  PropType,
} from 'vue'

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

export default defineComponent({
  props: {
    vertical: {
      type: Boolean as PropType<MarqueeProps['vertical']>,
      default: false,
    },

    direction: {
      type: String as PropType<MarqueeProps['direction']>,
      default: 'normal',
    },

    duration: {
      type: Number as PropType<MarqueeProps['duration']>,
      default: 20,
    },

    delay: {
      type: Number as PropType<MarqueeProps['delay']>,
      default: 0,
    },

    loop: {
      type: Number as PropType<MarqueeProps['loop']>,
      default: 0,
    },

    clone: {
      type: Boolean as PropType<MarqueeProps['clone']>,
      default: false,
    },

    gradient: {
      type: Boolean as PropType<MarqueeProps['gradient']>,
      default: false,
    },

    gradientColor: {
      type: Array as PropType<MarqueeProps['gradientColor']>,
      default: [255, 255, 255],
    },

    gradientWidth: {
      type: String as PropType<MarqueeProps['gradientWidth']>,
    },

    gradientLength: {
      type: String as PropType<MarqueeProps['gradientLength']>,
    },

    gradientMode: {
      type: String as PropType<MarqueeProps['gradientMode']>,
      default: 'overlay',
      validator: (value: string) => ['overlay', 'mask'].includes(value),
    },

    pauseOnHover: {
      type: Boolean as PropType<MarqueeProps['pauseOnHover']>,
      default: false,
    },

    pauseOnClick: {
      type: Boolean as PropType<MarqueeProps['pauseOnClick']>,
      default: false,
    },

    pauseOnReducedMotion: {
      type: Boolean as PropType<MarqueeProps['pauseOnReducedMotion']>,
      default: true,
    },

    pause: {
      type: Boolean as PropType<MarqueeProps['pause']>,
      default: false,
    },

    animateOnOverflowOnly: {
      type: Boolean as PropType<MarqueeProps['animateOnOverflowOnly']>,
      default: false,
    },
  },

  emits: [
    'onComplete',
    'onLoopComplete',
    'onPause',
    'onResume',
    'onOverflowDetected',
    'onOverflowCleared',
  ],

  setup(props, { emit }) {
    const cloneAmount = ref(0)

    const minWidth = ref('100%')
    const minHeight = ref('100%')

    const componentKey = ref(0)

    const verticalAnimationPause = ref(false)

    const animateOnOverflowPause = ref(true)

    const containerWidth = ref(0)
    const contentWidth = ref(0)

    const containerHeight = ref(0)
    const contentHeight = ref(0)

    const mouseOverMarquee = ref(false)
    const mouseDownMarquee = ref(false)
    const focusWithinMarquee = ref(false)

    const prefersReducedMotion = ref(false)
    let reducedMotionQuery: MediaQueryList | null = null

    const loopCounter = ref(0)
    const cloneInterval = ref<any>(null)

    const gradientLength = ref('200px')

    const ready = ref(false)

    const marqueeContent = ref<HTMLDivElement | any>(null)
    const marqueeOverlayContainer = ref<HTMLDivElement | any>(null)

    const ForcesUpdate = async () => {
      await checkForClone()

      // re-keying recreates the elements, which restarts the animation
      loopCounter.value = 0
      componentKey.value++
    }

    // driven by the browser's animation events so the count follows the real
    // animation, including the initial delay and any time spent paused.
    // the final iteration fires animationend instead of animationiteration.
    const loopCompleted = () => {
      loopCounter.value++

      if (props.loop !== 0 && loopCounter.value === props.loop) {
        emit('onComplete')
      }

      emit('onLoopComplete')
    }

    const checkForClone = async () => {
      if (props.vertical) {
        // pause the animation to prevent flickering
        verticalAnimationPause.value = true
      }

      minWidth.value = '0%'
      minHeight.value = '0%'

      if (
        marqueeContent.value !== null &&
        marqueeOverlayContainer.value !== null &&
        marqueeContent.value &&
        marqueeOverlayContainer.value
      ) {
        if (
          props.vertical &&
          'clientHeight' in marqueeContent.value &&
          'clientHeight' in marqueeOverlayContainer.value
        ) {
          contentHeight.value = marqueeContent.value.clientHeight
          containerHeight.value = marqueeOverlayContainer.value.clientHeight

          const localCloneAmount = Math.ceil(
            containerHeight.value / contentHeight.value,
          )

          cloneAmount.value = props.animateOnOverflowOnly
            ? 0
            : isFinite(localCloneAmount)
            ? localCloneAmount
            : 0

          // resume the animation
          verticalAnimationPause.value = false

          return cloneAmount.value
        } else if (
          !props.vertical &&
          'clientWidth' in marqueeContent.value &&
          'clientWidth' in marqueeOverlayContainer.value
        ) {
          contentWidth.value = marqueeContent.value.clientWidth
          containerWidth.value = marqueeOverlayContainer.value.clientWidth

          if (props.animateOnOverflowOnly && ready.value) {
            if (contentWidth.value <= containerWidth.value) {
              animateOnOverflowPause.value = true
              emit('onOverflowCleared')
            } else {
              animateOnOverflowPause.value = false
              emit('onOverflowDetected')
            }

            return 0 // don't clone if animateOnOverflowOnly is true
          }

          const localCloneAmount = Math.ceil(
            containerWidth.value / contentWidth.value,
          )

          cloneAmount.value = isFinite(localCloneAmount) ? localCloneAmount : 0

          return cloneAmount.value
        } else {
          minWidth.value = '100%'
          minHeight.value = '100%'
          return 0
        }
      } else {
        minWidth.value = '100%'
        minHeight.value = '100%'
        return 0
      }
    }

    watch(contentWidth, async () => {
      if (props.clone) {
        ForcesUpdate()
      }
    })

    watch(containerWidth, async () => {
      if (props.clone || props.animateOnOverflowOnly) {
        ForcesUpdate()
      }
    })

    // watch pauseAnimation for emitting events
    watch(
      () => props.pause,
      (newVal, oldVal) => {
        if (newVal !== oldVal) {
          if (newVal) {
            emit('onResume')
          } else {
            emit('onPause')
          }
        }
      },
    )

    const hoverStarted = () => {
      if (props.pauseOnHover) {
        emit('onPause')

        mouseOverMarquee.value = true
      }
    }

    const hoverEnded = () => {
      if (props.pauseOnHover) {
        emit('onResume')

        mouseOverMarquee.value = false
      }
    }

    const mouseDown = () => {
      if (props.pauseOnClick) {
        emit('onPause')

        mouseDownMarquee.value = true
      }
    }

    const mouseUp = () => {
      if (props.pauseOnClick) {
        emit('onResume')

        mouseDownMarquee.value = false
      }
    }

    // keep focused content in place so keyboard users can interact with it
    const focusStarted = () => {
      if (!focusWithinMarquee.value) {
        emit('onPause')

        focusWithinMarquee.value = true
      }
    }

    const focusEnded = (event: FocusEvent) => {
      const container = event.currentTarget as HTMLElement
      const nextTarget = event.relatedTarget as Node | null

      if (nextTarget && container.contains(nextTarget)) {
        return
      }

      emit('onResume')

      focusWithinMarquee.value = false
    }

    const updateReducedMotion = () => {
      prefersReducedMotion.value = reducedMotionQuery?.matches ?? false
    }

    const animationState = computed(() => {
      if (props.pause) {
        return 'paused'
      }

      if (focusWithinMarquee.value) {
        return 'paused'
      }

      if (props.pauseOnReducedMotion && prefersReducedMotion.value) {
        return 'paused'
      }

      if (props.vertical && verticalAnimationPause.value) {
        return 'paused'
      }

      if (props.animateOnOverflowOnly && animateOnOverflowPause.value) {
        return 'paused'
      }

      return 'running'
    })

    const hoverAnimationState = computed(() => {
      if (
        props.pauseOnHover &&
        (mouseOverMarquee.value || mouseDownMarquee.value)
      ) {
        return 'paused'
      }

      if (!props.pauseOnHover && animationState.value === 'paused') {
        return 'paused'
      }

      return 'running'
    })

    const clickAnimationState = computed(() => {
      if (props.pauseOnHover && mouseOverMarquee.value) {
        return 'paused'
      }

      if (props.pauseOnClick && mouseDownMarquee.value) {
        return 'paused'
      }

      if (!props.pauseOnHover && animationState.value === 'paused') {
        return 'paused'
      }

      return 'running'
    })

    const getCurrentStyle: any = computed(() => {
      const cssVariables = {
        '--duration': `${props.duration}s`,
        '--delay': `${props.delay}s`,
        '--direction': `${props.direction}`,
        '--pauseOnHover': `${hoverAnimationState.value}`,
        '--pauseOnClick': `${clickAnimationState.value}`,
        '--pauseAnimation': `${animationState.value}`,
        '--loops': `${props.loop === 0 ? 'infinite' : props.loop}`,
        '--gradient-color': `rgba(${props.gradientColor[0]}, ${props.gradientColor[1]}, ${props.gradientColor[2]}, 1), rgba(${props.gradientColor[0]}, ${props.gradientColor[1]}, ${props.gradientColor[2]}, 0)`,
        '--gradient-length': `${gradientLength.value}`,
        '--min-width': `${minWidth.value}`,
        '--min-height': `${minHeight.value}`,
      }

      const animationStyles = {
        '--orientation': 'scrollX',
        orientation: 'horizontal',
      }

      if (props.vertical) {
        animationStyles['--orientation'] = 'scrollY'
      }

      const styles = {
        ...cssVariables,
        ...animationStyles,
      }

      return styles
    })

    // Overlay mode paints `gradientColor` over the edges. Mask mode fades the
    // marquee itself, so it blends into any background.
    const showGradient = computed(
      () => props.gradient && props.gradientMode !== 'mask',
    )

    const showGradientMask = computed(
      () => props.gradient && props.gradientMode === 'mask',
    )

    const setupMarquee = async () => {
      if (props.vertical) {
        minHeight.value = '100%'
        minWidth.value = 'auto'

        if (props.animateOnOverflowOnly) {
          console.warn(
            'The `animateOnOverflowOnly` prop is not supported for vertical marquees.',
          )
        }
      } else {
        minHeight.value = 'auto'

        if (props.animateOnOverflowOnly) {
          minWidth.value = 'auto'
        } else {
          minWidth.value = '100%'
        }
      }

      // Deprecate the gradientWidth prop in favor of gradientLength
      if (props.gradient) {
        if (props.gradientWidth) {
          console.warn(
            'The `gradientWidth` prop has been deprecated and will be removed in a future release. Please use `gradientLength` instead.',
          )

          gradientLength.value = props.gradientWidth
        } else if (props.gradientLength) {
          gradientLength.value = props.gradientLength
        }
      }

      if (props.clone || props.animateOnOverflowOnly) {
        await checkForClone()
        ForcesUpdate()
        ready.value = true

        // keep re-measuring so clones and overflow state follow size changes
        cloneInterval.value = setInterval(checkForClone, 100)
      } else {
        ready.value = true
      }
    }

    // duplicated copies are aria-hidden, so any focusable elements inside them
    // must be removed from the tab order. they stay clickable for mouse users.
    const focusableSelector =
      'a[href], area[href], button, input, select, textarea, iframe, summary, audio[controls], video[controls], [contenteditable]:not([contenteditable="false"]), [tabindex]'

    const disableFocusInClones = () => {
      const root = marqueeContent.value?.parentElement

      if (!root) {
        return
      }

      root
        .querySelectorAll(':scope > .marquee[aria-hidden="true"]')
        .forEach((copy: Element) => {
          copy.querySelectorAll(focusableSelector).forEach((el: Element) => {
            el.setAttribute('tabindex', '-1')
          })
        })
    }

    onUpdated(disableFocusInClones)

    onMounted(async () => {
      if (typeof window !== 'undefined' && window.matchMedia) {
        reducedMotionQuery = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        )
        updateReducedMotion()
        reducedMotionQuery.addEventListener?.('change', updateReducedMotion)
      }

      setupMarquee()
    })

    onBeforeUnmount(() => {
      clearInterval(cloneInterval.value)
      reducedMotionQuery?.removeEventListener?.('change', updateReducedMotion)
    })

    return {
      ready,
      contentWidth,
      containerWidth,
      contentHeight,
      containerHeight,
      loopCounter,
      loopCompleted,
      mouseOverMarquee,
      mouseDownMarquee,
      focusWithinMarquee,
      prefersReducedMotion,
      minWidth,
      minHeight,
      animateOnOverflowPause,
      marqueeContent,
      marqueeOverlayContainer,
      componentKey,
      showGradient,
      showGradientMask,
      cloneAmount,
      ForcesUpdate,
      checkForClone,
      setupMarquee,
      getCurrentStyle,
      hoverStarted,
      hoverEnded,
      mouseDown,
      mouseUp,
      focusStarted,
      focusEnded,
    }
  },
})
</script>

<style>
.vue3-marquee {
  display: flex !important;
  position: relative;
}

.vue3-marquee.horizontal {
  overflow-x: hidden !important;
  flex-direction: row !important;
  width: 100%;
  height: max-content;
}

/* In RTL contexts, flex items start on the right, which leaves the clone on
   the wrong side of the leftward scroll. Pack items to the left instead. */
.vue3-marquee.horizontal:dir(rtl) {
  justify-content: flex-end;
}

.vue3-marquee.vertical {
  overflow-y: hidden !important;
  flex-direction: column !important;
  height: 100%;
  width: max-content;
}

.vue3-marquee:hover > .marquee {
  animation-play-state: var(--pauseOnHover);
}

.vue3-marquee:active > .marquee {
  animation-play-state: var(--pauseOnClick);
}

.vue3-marquee:focus-within > .marquee {
  animation-play-state: paused;
}

.vue3-marquee > .marquee {
  flex: 0 0 auto;
  min-width: var(--min-width);
  min-height: var(--min-height);
  z-index: 1;

  animation: var(--orientation) var(--duration) linear var(--delay) var(--loops);
  animation-play-state: var(--pauseAnimation);
  animation-direction: var(--direction);
}

.vue3-marquee.horizontal > .marquee {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.vue3-marquee.vertical > .marquee {
  display: flex;
  flex-direction: column;
  align-items: center;
}

@keyframes scrollX {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-100%);
  }
}

@keyframes scrollY {
  0% {
    transform: translateY(0%);
  }
  100% {
    transform: translateY(-100%);
  }
}

.vue3-marquee > .overlay {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.vue3-marquee > .transparent-overlay {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.vue3-marquee > .overlay::before,
.vue3-marquee > .overlay::after {
  content: '';
  position: absolute;
  z-index: 2;
}

.vue3-marquee.horizontal > .overlay::before,
.vue3-marquee.horizontal > .overlay::after {
  height: 100%;
  width: var(--gradient-length);
}

.vue3-marquee.vertical > .overlay::before,
.vue3-marquee.vertical > .overlay::after {
  height: var(--gradient-length);
  width: 100%;
}

/* Each edge gets its own gradient direction instead of rotating the trailing
   overlay, which left a 1px unfaded seam at fractional widths. */
.vue3-marquee.horizontal > .overlay::before {
  background: linear-gradient(to right, var(--gradient-color));
}

.vue3-marquee.horizontal > .overlay::after {
  background: linear-gradient(to left, var(--gradient-color));
}

.vue3-marquee.vertical > .overlay::before {
  background: linear-gradient(to bottom, var(--gradient-color));
}

.vue3-marquee.vertical > .overlay::after {
  background: linear-gradient(to top, var(--gradient-color));
}

.vue3-marquee > .overlay::before {
  left: 0;
  top: 0;
}

.vue3-marquee.horizontal > .overlay::after {
  right: 0;
  top: 0;
}

.vue3-marquee.vertical > .overlay::after {
  left: 0;
  bottom: 0;
}

.vue3-marquee.horizontal.gradient-mask {
  --gradient-mask: linear-gradient(
    to right,
    transparent,
    #000 var(--gradient-length),
    #000 calc(100% - var(--gradient-length)),
    transparent
  );
}

.vue3-marquee.vertical.gradient-mask {
  --gradient-mask: linear-gradient(
    to bottom,
    transparent,
    #000 var(--gradient-length),
    #000 calc(100% - var(--gradient-length)),
    transparent
  );
}

.vue3-marquee.gradient-mask {
  -webkit-mask-image: var(--gradient-mask);
  mask-image: var(--gradient-mask);
}
</style>
