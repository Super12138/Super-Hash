<script setup lang="ts">
import "mdui/components/list-item.js";
import "mdui/components/switch.js";
import "@mdui/icons/update--outlined.js";
import { useI18n } from "vue-i18n";

const checked = defineModel<boolean>({ required: true });

const { t } = useI18n();
</script>

<template>
    <mdui-list-item
        :headline="t('settings.auto-update.label')"
        :description="t('settings.auto-update.description')"
        @click.self="checked = !checked"
    >
        <mdui-icon-update--outlined slot="icon"></mdui-icon-update--outlined>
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
