import { acceptHMRUpdate, defineStore } from "pinia";
import { ref } from "vue";

export const useSystemNotificationStore = defineStore(
    "systemNotification",
    () => {
        const enable = ref(false);

        return { enable };
    },
    { persist: true }
);

if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useSystemNotificationStore, import.meta.hot));
}
