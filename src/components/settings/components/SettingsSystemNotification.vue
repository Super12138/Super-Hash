<script setup lang="ts">
import "@mdui/icons/notifications-active--outlined.js";
import { snackbar } from "mdui";
import "mdui/components/list-item.js";
import "mdui/components/switch.js";
import { watch } from "vue";
import { useI18n } from "vue-i18n";

import { useNotification } from "@/composables/useNotification";
import { NOTIFICATION_TAG } from "@/interfaces/constants";

const props = defineProps<{
    checked: boolean;
}>();

defineEmits<{
    (e: "change", value: boolean): void;
}>();

const { t } = useI18n();

const { isSupported, isPermissionDenied, send } = useNotification();

const sendTestNotification = async () => {
    if (!isSupported.value) {
        snackbar({ message: t("notification.not-supported") });
        return;
    }
    if (await isPermissionDenied()) {
        snackbar({ message: t("notification.permission-denied") });
        return;
    }
    send({
        title: t("notification.test-title"),
        dir: "auto",
        lang: "zh",
        tag: NOTIFICATION_TAG,
    });
};

// 可能需要在确定一次以后再也不显示弹窗
/* watch(
    permissionGranted,
    (granted) => {
        if (!granted) {
            alert({
                headline: t("tip"),
                description: t("settings.system-notification.permission-info"),
            });
        }
    },
    { immediate: true },
); */

watch(
    () => props.checked,
    (enabled) => {
        if (enabled) sendTestNotification();
    }
);
</script>

<template>
    <mdui-list-item
        :headline="t('settings.system-notification.label')"
        :description="t('settings.system-notification.description')"
        @click.self="if (isSupported) $emit('change', !checked);"
    >
        <mdui-icon-notifications-active--outlined
            slot="icon"
        ></mdui-icon-notifications-active--outlined>
        <mdui-switch
            slot="end-icon"
            :checked="checked"
            @change.self="
                (e: CustomEvent<void> & Event) => {
                    if (e.target && 'checked' in e.target) {
                        if (isSupported) {
                            $emit('change', (e.target as HTMLInputElement).checked);
                        }
                    }
                }
            "
        ></mdui-switch>
    </mdui-list-item>

    <mdui-button
        variant="tonal"
        :class="{ expanded: checked }"
        :inert="!checked"
        @click="sendTestNotification"
    >
        {{ t("settings.system-notification.button") }}
    </mdui-button>
</template>

<style lang="css" scoped>
mdui-button {
    display: block;
    height: 0;
    margin: 0 1rem;
    overflow: hidden;
    opacity: 0;
    transform: translateY(-10px);
    transition:
        height var(--mdui-motion-duration-medium1) var(--mdui-motion-easing-standard-accelerate),
        margin var(--mdui-motion-duration-medium1) var(--mdui-motion-easing-standard-accelerate),
        opacity var(--mdui-motion-duration-medium1) var(--mdui-motion-easing-standard-accelerate),
        transform var(--mdui-motion-duration-medium1) var(--mdui-motion-easing-standard-accelerate);
}

mdui-button.expanded {
    height: 40px;
    margin: 0.5rem 1rem;
    opacity: 1;
    transform: translateY(0);
    transition:
        height var(--mdui-motion-duration-medium2) var(--mdui-motion-easing-standard-decelerate),
        margin var(--mdui-motion-duration-medium2) var(--mdui-motion-easing-standard-decelerate),
        opacity var(--mdui-motion-duration-medium2) var(--mdui-motion-easing-standard-decelerate),
        transform var(--mdui-motion-duration-medium2) var(--mdui-motion-easing-standard-decelerate);
}
</style>
