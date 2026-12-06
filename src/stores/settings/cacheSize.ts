import { acceptHMRUpdate, defineStore } from "pinia";
import { ref } from "vue";

export const useCacheSizeStore = defineStore(
    "cacheSize",
    () => {
        const size = ref(2048);

        return { size };
    },
    { persist: true }
);

if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useCacheSizeStore, import.meta.hot));
}
