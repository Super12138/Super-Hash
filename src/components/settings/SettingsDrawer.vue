<script setup lang="ts">
import "@mdui/icons/close--outlined.js";
import "mdui/components/button-icon.js";
import "mdui/components/list.js";
import "mdui/components/navigation-drawer.js";
import type { NavigationDrawer } from "mdui/components/navigation-drawer.js";
import { useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";

import { Platform } from "@/interfaces/Platform.ts";
import { useAppSettingsStore } from "@/stores/settings/appSettings.ts";
import { isWeiXinEnvironment } from "@/utils/system.ts";

import SettingsAbout from "./components/SettingsAbout.vue";
import SettingsAlgorithmSuggest from "./components/SettingsAlgorithmSuggest.vue";
import SettingsAutoCopy from "./components/SettingsAutoCopy.vue";
import SettingsAutoUpdate from "./components/SettingsAutoUpdate.vue";
import SettingsClearCache from "./components/SettingsClearCache.vue";
import SettingsLanguage from "./components/SettingsLanguage.vue";
import SettingsReset from "./components/SettingsReset.vue";
import SettingsSystemNotification from "./components/SettingsSystemNotification.vue";
import SettingsThemeColor from "./components/SettingsThemeColor.vue";

const isOpen = defineModel<boolean>({ required: true });

const appSettings = useAppSettingsStore();

const { t } = useI18n();
const settingsDrawer = useTemplateRef<NavigationDrawer>("settings-drawer");
const enableAutoUpdate = Platform.isDesktopDefault || Platform.isDev;

const onClosed = () => {
    isOpen.value = false;
};

const closeDrawer = () => {
    if (settingsDrawer.value) {
        settingsDrawer.value.open = false;
    }
};
</script>

<template>
    <mdui-navigation-drawer
        placement="right"
        close-on-esc
        close-on-overlay-click
        :open="isOpen"
        ref="settings-drawer"
        @closed="onClosed()"
    >
        <div class="drawer-title">
            <span>{{ t("settings.label") }}</span>
            <mdui-button-icon @click="closeDrawer()">
                <mdui-icon-close--outlined></mdui-icon-close--outlined>
            </mdui-button-icon>
        </div>
        <mdui-list style="flex-direction: column; justify-content: center; display: flex">
            <SettingsAlgorithmSuggest v-model="appSettings.algorithmSuggestEnable" />
            <SettingsSystemNotification
                v-if="!isWeiXinEnvironment()"
                v-model="appSettings.systemNotificationEnable"
            />
            <SettingsAutoCopy v-model="appSettings.autoCopyEnable" />
            <SettingsAutoUpdate v-if="enableAutoUpdate" v-model="appSettings.autoUpdateEnable" />
            <SettingsThemeColor />
            <SettingsLanguage />
            <SettingsClearCache />
            <SettingsReset />
            <SettingsAbout />
        </mdui-list>
    </mdui-navigation-drawer>
</template>
