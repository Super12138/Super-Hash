// stores/appSettings.ts
import { acceptHMRUpdate, defineStore } from "pinia";
import { ref } from "vue";

export const useAppSettingsStore = defineStore(
    "appSettings",
    () => {
        // 各模块开关
        const algorithmSuggestEnable = ref(true);
        const autoCopyEnable = ref(true);
        const autoUpdateEnable = ref(true);
        const systemNotificationEnable = ref(false);

        // 语言
        const language = ref(navigator.language);

        // 主题色
        const themeColor = ref("#0f032b");
        function resetThemeColor() {
            themeColor.value = "#0f032b";
        }

        function $reset() {
            algorithmSuggestEnable.value = true;
            autoCopyEnable.value = true;
            autoUpdateEnable.value = true;
            systemNotificationEnable.value = false;
            language.value = navigator.language;
            themeColor.value = "#0f032b";
        }

        return {
            algorithmSuggestEnable,
            autoCopyEnable,
            autoUpdateEnable,
            systemNotificationEnable,
            language,
            themeColor,
            $reset,
            resetThemeColor,
        };
    },
    { persist: true }
);

if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useAppSettingsStore, import.meta.hot));
}
