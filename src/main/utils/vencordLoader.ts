/*
 * Vesktop, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2025 Vendicated and Vesktop contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { existsSync } from "fs";
import { readFile, rename, rm, writeFile } from "fs/promises";
import { join } from "path";

import { SESSION_DATA_DIR, USER_AGENT } from "../constants";
import { State } from "../settings";
import { VENCORD_DIR } from "../vencordDir";
import { downloadFile, fetchie } from "./http";

const API_BASE = "https://api.github.com";
const LATEST_ASAR_URL = "https://github.com/maltsoup/MaltCord/releases/latest/download/equibop.asar";
const VERSION_FILE = join(SESSION_DATA_DIR, "maltcord-version");

export interface ReleaseAsset {
    name: string;
    browser_download_url: string;
    digest?: string;
    updated_at?: string;
    size?: number;
}

export interface ReleaseData {
    name: string;
    tag_name: string;
    html_url: string;
    assets: ReleaseAsset[];
}

export async function githubGet(endpoint: string) {
    const opts: RequestInit = {
        headers: {
            Accept: "application/vnd.github+json",
            "User-Agent": USER_AGENT
        }
    };

    if (process.env.GITHUB_TOKEN) (opts.headers! as any).Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    return fetchie(API_BASE + endpoint, opts);
}

async function getLatestAsar() {
    const res = await githubGet("/repos/maltsoup/MaltCord/releases/latest");
    const release = (await res.json()) as ReleaseData;

    const asset = release.assets.find(asset => asset.name === "equibop.asar");
    if (!asset) throw new Error("MaltCord release does not contain equibop.asar");

    return asset;
}

function getVersion(asset: ReleaseAsset) {
    return asset.digest ?? `${asset.updated_at}:${asset.size}`;
}

export async function downloadVencordAsar(asset?: ReleaseAsset) {
    let target = asset;
    if (!target) {
        try {
            target = await getLatestAsar();
        } catch (err) {
            console.warn("Failed to look up the latest MaltCord release, using the latest download URL", err);
        }
    }

    const tmp = `${VENCORD_DIR}.download`;
    try {
        await downloadFile(target?.browser_download_url ?? LATEST_ASAR_URL, tmp, {}, { retryOnNetworkError: true });
        await rename(tmp, VENCORD_DIR);
    } finally {
        await rm(tmp, { force: true });
    }

    if (target) await writeFile(VERSION_FILE, getVersion(target), "utf8").catch(() => {});
}

export function isValidVencordInstall(dir: string) {
    return existsSync(join(dir, "equibop/main.js"));
}

export async function ensureVencordFiles(onUpdate?: () => void) {
    if (State.store.maltcordDir) return;

    if (!existsSync(VENCORD_DIR)) {
        onUpdate?.();
        return downloadVencordAsar();
    }

    try {
        const asset = await getLatestAsar();
        const currentVersion = await readFile(VERSION_FILE, "utf8").catch(() => null);
        if (currentVersion === getVersion(asset)) return;

        console.log("Updating MaltCord...");
        onUpdate?.();
        await downloadVencordAsar(asset);
    } catch (err) {
        console.error("Failed to update MaltCord:", err);
    }
}
