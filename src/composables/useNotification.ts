import { isTauri } from "@tauri-apps/api/core";
import {
    isPermissionGranted,
    requestPermission,
    sendNotification,
} from "@tauri-apps/plugin-notification";
import { createEventHook, useSupported } from "@vueuse/core";

import { isAndroidDevice, isWeiXinEnvironment } from "@/utils/system";

export interface NotificationOptions {
    title?: string;
    body?: string;
    dir?: "auto" | "ltr" | "rtl";
    icon?: string;
    lang?: string;
    tag?: string;
}

export function useNotification() {
    const { on: onClick, trigger: clickTrigger } = createEventHook<Event>();

    const isSupported = useSupported(() => "Notification" in window && !isWeiXinEnvironment());

    /**
     * 检查通知权限是否被禁止
     *
     * 检测当前环境下通知权限是否被禁止。对于Tauri环境，可能会触发权限的索取（受Tauri API所限）
     *
     * @returns 是否被禁止
     */
    async function isPermissionDenied() {
        console.log("[Notification] Checking permission status...");

        if (isTauri()) {
            console.log("[Notification] Running in Tauri environment.");

            const permission = await requestPermission();
            console.log("[Notification] Tauri permission status:", permission);

            return permission === "denied";
        }

        console.log("[Notification] Running in browser environment.");
        console.log("[Notification] Browser permission status:", Notification.permission);

        if (!isSupported.value) return false;

        return Notification.permission === "denied";
    }

    /**
     * 检查通知权限是否授予
     *
     * @returns 权限是否授予
     */
    async function permissionGranted() {
        if (isTauri()) {
            console.log("[Notification] Checking Tauri permission status.");

            return await isPermissionGranted();
        }

        return (
            isSupported.value &&
            "permission" in Notification &&
            Notification.permission === "granted"
        );
    }

    /**
     * 请求通知权限
     *
     * 向用户请求浏览器的通知权限，若用户明确禁止则不再请求。
     *
     * @returns 请求结果，成功/失败（若用户先前已经拒绝则返回false）
     */
    async function getPermission() {
        if (isTauri()) {
            const permission = await requestPermission();
            return permission === "granted";
        }

        if (!isSupported.value) return false;

        if (Notification.permission !== "denied") {
            console.log("[Notification] Requesting browser notification permission...");

            try {
                const result = await Notification.requestPermission();
                return result === "granted";
            } catch (e) {
                console.error("[Notification] Failed to request browser permission:", e);
                return false;
            }
        } else {
            // 在用户明确禁止获取权限的情况下不再请求权限
            return false;
        }
    }

    async function sendOneNotification(options: NotificationOptions) {
        if (isTauri()) {
            console.log("[Notification] Sending notification via Tauri API.");

            sendNotification({
                title: options.title || "",
                body: options.body,
                icon: options.icon,
            });
        } else {
            console.log("[Notification] Sending notification via Web API.");

            if (isAndroidDevice()) {
                console.log("[Notification] Android detected, trying Service Worker notification.");

                // refine by deepseek
                if ("serviceWorker" in navigator) {
                    try {
                        const registration =
                            await navigator.serviceWorker.getRegistration("/sw.js");

                        if (registration) {
                            await registration.showNotification(options.title || "", {
                                body: options.body,
                                icon: options.icon,
                                tag: options.tag,
                                lang: options.lang,
                                dir: options.dir,
                            });
                            return;
                        }
                    } catch (swError) {
                        console.warn("[Notification] Service Worker notification failed:", swError);
                    }
                }

                try {
                    console.log("[Notification] Falling back to native browser notification.");

                    new Notification(options.title || "", {
                        body: options.body,
                        lang: options.lang,
                        dir: options.dir,
                        tag: options.tag,
                        icon: options.icon,
                    }).onclick = clickTrigger;
                } catch (nativeError) {
                    console.error(
                        "[Notification] Native browser notification failed:",
                        nativeError
                    );
                }
            } else {
                new Notification(options.title || "", {
                    body: options.body,
                    lang: options.lang,
                    dir: options.dir,
                    tag: options.tag,
                    icon: options.icon,
                }).onclick = clickTrigger;
            }
        }
    }

    /**
     * 对外发送系统通知的接口
     *
     * 它在发送通知前自动检查权限是否授权，未授权则会主动申请权限，符合运行时权限的相关标准。
     *
     * @param options 通知选项
     */
    async function send(options: NotificationOptions) {
        console.log("[Notification] Current permission status:", await permissionGranted());

        if (!isSupported.value) return;

        if (await permissionGranted()) {
            console.log("[Notification] Permission granted, sending notification.");
            await sendOneNotification(options);
        } else {
            console.log("[Notification] Permission not granted.");

            if (await getPermission()) {
                await sendOneNotification(options);
            }
        }
    }

    return {
        isSupported,
        isPermissionDenied,
        permissionGranted,
        getPermission,
        send,
        onClick,
    };
}
