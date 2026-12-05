---
title: Home
description: A simple dynamic marquee component made for your Vue 3/Nuxt applications.
seo:
  title: Home
  description: A simple dynamic marquee component made for your Vue 3/Nuxt applications.
---

::u-page-hero{class="dark:bg-gradient-to-b from-neutral-900 to-neutral-950"}
---
orientation: horizontal
---
#top
:hero-background

#title
Vue 3 [Marquee]{.text-primary}

#description
A simple, zero-dependency marquee component made for your Vue 3 and Nuxt applications.

#links
  :::u-button
  ---
  size: xl
  to: /introduction/installation
  trailing-icon: i-lucide-arrow-right
  ---
  Get started
  :::

  :::u-button
  ---
  color: neutral
  icon: i-simple-icons-github
  size: xl
  to: https://github.com/megasanjay/vue3-marquee
  target: _blank
  variant: outline
  ---
  Open on GitHub
  :::

#default
  :::prose-pre
  ---
  code: |
    <script setup>
    import { Vue3Marquee } from 'vue3-marquee'
    </script>

    <template>
      <Vue3Marquee :duration="20" pause-on-hover clone>
        <img v-for="logo in logos" :key="logo" :src="logo" />
      </Vue3Marquee>
    </template>
  filename: App.vue
  ---

  ```vue [App.vue]
  <script setup>
  import { Vue3Marquee } from 'vue3-marquee'
  </script>

  <template>
    <Vue3Marquee :duration="20" pause-on-hover clone>
      <img v-for="logo in logos" :key="logo" :src="logo" />
    </Vue3Marquee>
  </template>
  ```
  :::
::

::u-page-section{class="dark:bg-neutral-950"}
#title
What's included

#features
  :::u-page-feature
  ---
  icon: i-lucide-package-x
  ---
  #title
  Zero Dependencies

  #description
  This is a simple Vue 3 component with no external dependencies. All the styling is done with pure CSS.
  :::

  :::u-page-feature
  ---
  icon: i-simple-icons-typescript
  ---
  #title
  Typescript Support

  #description
  Native TS support has been provided with this library.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-mouse-pointer-click
  ---
  #title
  Easy to use

  #description
  Only a single component with all the props you need.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-arrow-up-down
  ---
  #title
  Vertical Marquee

  #description
  You can also create a vertical marquee with this component.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-copy
  ---
  #title
  Cloning

  #description
  You can clone the children if there is not enough content to fill the marquee.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-pointer
  ---
  #title
  Events

  #description
  Use mouse events for use as a carousel or slider alternative.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-sparkles
  to: /ai/mcp
  ---
  #title
  AI-ready docs

  #description
  Connect your AI assistant to the built-in MCP server so it can look up props, events and examples while it codes.
  :::
::

::u-page-section{class="dark:bg-gradient-to-b from-neutral-950 to-neutral-900"}
  :::u-page-c-t-a
  ---
  links:
    - label: Get started
      to: '/introduction/installation'
      trailingIcon: i-lucide-arrow-right
    - label: See the examples
      to: '/examples'
      variant: subtle
      icon: i-lucide-eye
  title: Add a marquee in minutes
  description: Install the package, drop in the component and you're done. Every prop is documented with a live demo.
  class: dark:bg-neutral-950
  ---

  :stars-bg
  :::
::
