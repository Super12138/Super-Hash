import { isTauri } from "@tauri-apps/api/core";
import {
    isPermissionGranted,
    requestPermission,
    sendNotification,
} from "@tauri-apps/plugin-notification";
import { createEventHook, useSupported } from "@vueuse/core";

import { isAndroidDevice } from "@/utils/system";

export interface NotificationOptions {
    title?: string;
    body?: string;
    dir?: "auto" | "ltr" | "rtl";
    icon?: string;
    lang?: string;
    tag?: string;
}

export function useNotification() {
    const isSupported = useSupported(() => "Notification" in window);

    async function isPermissionDenied() {
        console.log("[Notification] Checking permission status...");

        if (isTauri()) {
            console.log("[Notification] Running in Tauri environment.");

            const permission = await requestPermission();
            console.log("[Notification] Tauri permission status:", permission);

            return permission === "denied";
        } else {
            console.log("[Notification] Running in browser environment.");
            console.log("[Notification] Browser permission status:", Notification.permission);

            return Notification.permission === "denied";
        }
    }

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

    const { on: onClick, trigger: clickTrigger } = createEventHook<Event>();

    async function getPermission() {
        if (isTauri()) {
            const permission = await requestPermission();
            return permission === "granted";
        } else {
            if (Notification.permission !== "denied") {
                // Do not request permission again if it was explicitly denied.
                console.log("[Notification] Requesting browser notification permission...");

                try {
                    const result = await Notification.requestPermission();
                    return result === "granted";
                } catch (e) {
                    console.error("[Notification] Failed to request browser permission:", e);
                    return false;
                }
            } else {
                return false;
            }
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

    async function send(options: NotificationOptions) {
        console.log("[Notification] Current permission status:", await permissionGranted());

        if (!isSupported.value) return;

        if (await permissionGranted()) {
            console.log("[Notification] Permission granted, sending notification.");
            sendOneNotification(options);
        } else {
            console.log("[Notification] Permission not granted.");

            if (await getPermission()) {
                sendOneNotification(options);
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
