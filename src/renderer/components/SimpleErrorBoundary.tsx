/*
 * Vesktop, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2025 Vendicated and Vesktop contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Card, ErrorBoundary, Heading, Paragraph, TextButton } from "@equicord/types/components";
import type { PropsWithChildren } from "react";

function openSupport() {
    window.open("https://github.com/maltsoup/Maltbop/issues", "_blank");
}

function Fallback() {
    return (
        <Card variant="danger">
            <Heading tag="h4">Something went wrong.</Heading>
            <Paragraph>
                Please make sure MaltCord and Maltbop are fully up to date. You can report issues on{" "}
                <TextButton variant="link" onClick={openSupport}>
                    GitHub
                </TextButton>
            </Paragraph>
        </Card>
    );
}

export function SimpleErrorBoundary({ children }: PropsWithChildren<{}>) {
    return <ErrorBoundary fallback={Fallback}>{children}</ErrorBoundary>;
}
