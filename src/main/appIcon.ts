/*
 * Vesktop, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2026 Vendicated and Vesktop contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { join } from "path";

import type { BrowserWindowConstructorOptions } from "electron";
import { STATIC_DIR } from "shared/paths";

import { Settings } from "./settings";

function iconName() {
    return Settings.store.discordIcon ? "icon-discord" : "icon";
}

export function getAppIconOptions(): Pick<BrowserWindowConstructorOptions, "icon"> {
    if (process.platform === "darwin") return {};

    return {
        icon: join(STATIC_DIR, `${iconName()}.${process.platform === "win32" ? "ico" : "png"}`)
    };
}
