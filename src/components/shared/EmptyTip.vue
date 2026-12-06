<script setup lang="ts">
defineProps<{ tip: string }>();
</script>

<template>
    <span>{{ tip }}</span>
</template>

<style lang="css" scoped>
span {
    display: block;
    text-align: center;
    color: var(--mdui-color-on-surface-variant);
    line-height: var(--mdui-typescale-body-large-line-height);
    font-size: var(--mdui-typescale-body-large-size);
    letter-spacing: var(--mdui-typescale-body-large-tracking);
    font-weight: var(--mdui-typescale-body-large-weight);
}
</style>
