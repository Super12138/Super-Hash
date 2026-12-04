import { defineConfig } from "@x18n/core";

export default defineConfig({
    sourceLocale: "zh-CN",
    resources: [
        {
            pattern: "src/locales/{locale}.{ext}",
        },
    ],
    keyStyle: "nested",
});
