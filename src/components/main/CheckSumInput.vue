<script setup lang="ts">
import "mdui/components/text-field.js";
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";

import { Algorithms } from "@/interfaces/Algorithms";
import { useAlgorithmSuggestStore } from "@/stores/settings/algorithmSuggest";
import { useFileConfigurationStore } from "@/stores/ui/file-configuration";

const value = defineModel<string>({ required: true });
defineProps<{ enabled: boolean }>();

const { t } = useI18n();

const isSuggestionSuccessful = ref<boolean>(false);

const algorithmSuggestStore = useAlgorithmSuggestStore();
const fileConfigurationStore = useFileConfigurationStore();

const detectAndWriteAlgorithm = () => {
    if (algorithmSuggestStore.enable) {
        switch (value.value.trim().length) {
            case 32:
                fileConfigurationStore.algorithm = Algorithms.MD5;
                isSuggestionSuccessful.value = true;
                break;
            case 40:
                fileConfigurationStore.algorithm = Algorithms.SHA1;
                isSuggestionSuccessful.value = true;
                break;
            case 64:
                fileConfigurationStore.algorithm = Algorithms.SHA256;
                isSuggestionSuccessful.value = true;
                break;
            case 96:
                fileConfigurationStore.algorithm = Algorithms.SHA384;
                isSuggestionSuccessful.value = true;
                break;
            default:
                isSuggestionSuccessful.value = false;
                break;
        }
    }
};

const textFieldHelper = computed(() =>
    isSuggestionSuccessful.value ? t("checksum-input.match-algorithm") : t("checksum-input.helper")
);

// TODO: 看看能不能用 $subscribe 替代
watch(
    () => fileConfigurationStore.mode,
    () => (isSuggestionSuccessful.value = false)
);
</script>

<template>
    <mdui-text-field
        :label="t('checksum-input.label')"
        :helper="textFieldHelper"
        clearable
        :disabled="!enabled"
        :value="value"
        @input="
            (e: Event) => {
                value = (e.target as HTMLInputElement).value.trim();
            }
        "
        @keyup.enter="detectAndWriteAlgorithm"
        @change="detectAndWriteAlgorithm"
    ></mdui-text-field>
</template>

<style lang="css" scoped>
mdui-text-field {
    margin-bottom: 1.5rem;
}
</style>
