<template>
    <UButton :class="'cursor-pointer'" class="p-3" @click="toggleColorMode" color="neutral" variant="outline">
        <font-awesome-icon v-if="colorModeItem === 'light'" class="text-yellow-600" icon="fa-solid fa-sun" />
        <font-awesome-icon class="rotate-235" v-else icon="fa-solid fa-moon" />
    </UButton>
</template>
<script setup lang="ts">
const colorMode = useColorMode();
const toggleColorMode = () => {
    console.log(colorMode.preference);
    colorMode.preference = colorMode.preference === 'dark' ? 'light' : 'dark';
}
const colorModeItem = computed(() => colorMode.preference);

</script>