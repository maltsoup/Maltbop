/*
 * Vesktop, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2026 Vendicated and Vesktop contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Settings } from "renderer/settings";

import { addPatch } from "./shared";

// Discord's desktop client version at the time this was written. It is only used
// for experiment bucketing and client identification, not for update checks.
const DESKTOP_CLIENT_VERSION = "1.0.9255";

function encodeBase64(value: unknown) {
    const bytes = new TextEncoder().encode(JSON.stringify(value));
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
}

function decodeBase64(value: string) {
    const binary = atob(value);
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
}

function spoofSuperProperties(properties: Record<string, unknown>) {
    if (!Settings.store.spoofDesktop) return properties;

    // Remove the browser fields Discord adds when it thinks this is the web app.
    const {
        browser_user_agent: _browser_user_agent,
        browser_version: _browser_version,
        device: _device,
        device_model_name: _device_model_name,
        ...rest
    } = properties;

    return {
        ...rest,
        os: "Windows",
        browser: "Discord Client",
        release_channel: Settings.store.discordBranch,
        client_version: DESKTOP_CLIENT_VERSION,
        os_version: "10.0.22631",
        os_version_is_release: true,
        os_sdk_version: "22631",
        os_arch: "x64",
        app_arch: "x64",
        system_locale: navigator.language || "en-US"
    };
}

addPatch({
    patches: [
        {
            find: "getSuperPropertiesBase64:",
            group: true,
            replacement: [
                // getSuperProperties() and getSuperPropertiesBase64() are the two
                // functions behind the gateway IDENTIFY payload and the
                // X-Super-Properties header. Override their return values so both
                // describe a real Discord desktop client.
                {
                    match: /function (\i)\(\)\{return (\i)\}function (\i)\(\)\{return (\i)\}/,
                    replace:
                        "function $1(){return $self.spoofSuperProperties($2)}function $3(){return $self.spoofSuperPropertiesBase64($4)}"
                }
            ]
        },
        {
            // The gateway builds the IDENTIFY payload from its own cached copy of the
            // analytics module, so override the properties again right before they
            // are sent. This guarantees the connection identifies as a desktop client.
            find: "handleIdentify=()=>",
            replacement: {
                match: /properties:\{\.\.\.(\i)\.default\.getSuperProperties\(\),/,
                replace: "properties:{...$1.default.getSuperProperties(),...$self.spoofSuperProperties({}),"
            }
        }
    ],

    spoofSuperProperties,

    spoofSuperPropertiesBase64(encoded: string | null) {
        if (!Settings.store.spoofDesktop || !encoded) return encoded;

        try {
            return encodeBase64(spoofSuperProperties(decodeBase64(encoded)));
        } catch {
            return encoded;
        }
    }
});
