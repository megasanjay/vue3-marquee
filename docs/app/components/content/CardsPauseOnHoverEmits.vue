<template>
  <Vue3Marquee
    :pause-on-hover="true"
    @on-pause="playState = 'paused'"
    @on-resume="playState = 'playing'"
  >
    <div
      v-for="avatar in avatarArray"
      :key="avatar"
      class="card"
    >
      <img
        :src="avatar"
        width="100"
        height="100"
      >
      <p style="margin-top: 10px; margin-bottom: 0px">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <UButton
        label="Learn More"
        class="mt-2.5"
      />
    </div>
  </Vue3Marquee>
  <p style="text-align: center">
    This animation is {{ playState }}.
  </p>
</template>

<script setup>
const avatarArray = reactive([])
const playState = ref('playing')

for (let i = 0; i < 5; i++) {
  avatarArray.push(
    `https://api.dicebear.com/11.x/gaze/svg?seed=${Math.random().toString(36).slice(2, 8)}&animation=true`
  )
}
</script>

<style scoped>
.card {
  width: 300px;
  border-radius: 3%;
  background-color: rgb(241, 241, 241);
  margin: 20px 40px;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
}

.dark .card {
  background-color: rgb(31, 30, 28);
}
</style>
