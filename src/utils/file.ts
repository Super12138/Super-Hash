import { filesize } from "filesize";
import { ref, toValue, watchEffect, type MaybeRefOrGetter, type Ref } from "vue";

/**
 * 格式化文件大小
 *
 * @param file 要获取大小的文件
 * @returns 格式化后的文件大小字符串 Ref 响应式引用（最大支持TB），如 `1 GB`
 */
export function useFileInfo(file: MaybeRefOrGetter<File | null>): Ref<string, string> {
    const fileInfo = ref("");

    watchEffect(() => {
        const fileValue = toValue(file);
        if (fileValue !== null && fileValue !== undefined) {
            try {
                fileInfo.value = `${fileValue.name} (${filesize(fileValue.size)})`;
            } catch (error) {
                console.error(error);
                fileInfo.value = fileValue.name;
            }
        } else {
            fileInfo.value = "";
        }
    });

    return fileInfo;
}

export function useFileNotBlankCheck(file: MaybeRefOrGetter<File | null>): Ref<boolean, boolean> {
    const state = ref(false);

    watchEffect(() => {
        const fileValue = toValue(file);
        state.value = fileValue !== null && fileValue !== undefined;
    });

    return state;
}
