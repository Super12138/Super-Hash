import { acceptHMRUpdate, defineStore } from "pinia";
import { ref } from "vue";

export const useAutoUpdateStore = defineStore(
    "autoUpdate",
    () => {
        const enable = ref(true);

        return { enable };
    },
    { persist: true }
);

if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useAutoUpdateStore, import.meta.hot));
}
