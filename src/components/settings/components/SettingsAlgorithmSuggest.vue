<script setup lang="ts">
import "mdui/components/list-item.js";
import "mdui/components/switch.js";
import "@mdui/icons/tips-and-updates--outlined.js";
import { useI18n } from "vue-i18n";

const checked = defineModel<boolean>({ required: true });

const { t } = useI18n();
</script>

<template>
    <mdui-list-item
        :headline="t('settings.algorithm-suggest.label')"
        :description="t('settings.algorithm-suggest.description')"
        @click.self="checked = !checked"
    >
        <mdui-icon-tips-and-updates--outlined slot="icon"></mdui-icon-tips-and-updates--outlined>
        <mdui-switch
            slot="end-icon"
            :checked="checked"
            @change.self="
                (e: Event) => {
                    if (e.target && 'checked' in e.target) {
                        checked = (e.target as HTMLInputElement).checked;
                    }
                }
            "
        ></mdui-switch>
    </mdui-list-item>
</template>
