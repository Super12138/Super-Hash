<script setup lang="ts">
import "mdui/components/dialog.js";
import type { Dialog } from "mdui/components/dialog.js";
import { onMounted, useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";

import { APP_LANGUAGES } from "@/interfaces/constants";
import { useAppSettingsStore } from "@/stores/settings/appSettings.ts";

import SettingsLanguageItem from "./SettingsLanguageItem.vue";

const { t, locale } = useI18n();
const isOpen = defineModel<boolean>({ required: true });
const dialogRef = useTemplateRef<Dialog>("dialog");
const appSettings = useAppSettingsStore();

const onClosed = () => {
    isOpen.value = false;
};

const setLanguage = (languageTag: string) => {
    if (import.meta.env.DEV) {
        console.log(`[Language] Selected: ${languageTag}`);
    }
    if (dialogRef.value) {
        dialogRef.value.open = false;
    }
    if (appSettings.language !== languageTag) {
        if (import.meta.env.DEV) {
            console.log(`[Language] Apply: ${languageTag}`);
        }
        appSettings.language = languageTag;
        locale.value = languageTag;
    }
};

appSettings.$subscribe((mutation, state) => {
    locale.value = state.language;
});

// TODO: 确认一下这种写法和 immediate 的效果一样
onMounted(() => {
    locale.value = appSettings.language;
});
</script>

<template>
    <mdui-dialog
        :headline="t('settings.language.dialog.headline')"
        :description="t('settings.language.dialog.description')"
        :open="isOpen"
        close-on-overlay-click="true"
        @closed.self="onClosed()"
        ref="dialog"
    >
        <mdui-list>
            <SettingsLanguageItem
                v-for="language in APP_LANGUAGES"
                :key="language.tag"
                :name="language.name"
                :checked="locale === language.tag"
                @select="setLanguage(language.tag)"
            />
        </mdui-list>
    </mdui-dialog>
</template>
