import { acceptHMRUpdate, defineStore } from "pinia";
import { ref } from "vue";

export const useAlgorithmSuggestStore = defineStore(
    "algorithmSuggest",
    () => {
        const enable = ref(true);

        return { enable };
    },
    { persist: true }
);

if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useAlgorithmSuggestStore, import.meta.hot));
}
