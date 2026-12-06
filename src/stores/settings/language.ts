import { acceptHMRUpdate, defineStore } from "pinia";
import { ref } from "vue";

export const useLanguageStore = defineStore(
    "language",
    () => {
        const language = ref(navigator.language);
        function $reset() {
            language.value = navigator.language;
        }

        return { language, $reset };
    },
    { persist: true }
);

if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useLanguageStore, import.meta.hot));
}
