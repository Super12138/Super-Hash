<script setup lang="ts">
import "mdui/components/list-item.js";
import "mdui/components/radio.js";

defineProps<{
    name: string;
    checked: boolean;
}>();

const emit = defineEmits<{ select: [] }>();
</script>

<template>
    <mdui-list-item :headline="name" rounded @click.self="emit('select')">
        <mdui-radio :checked="checked" slot="icon" @click="emit('select')"></mdui-radio>
    </mdui-list-item>
</template>
