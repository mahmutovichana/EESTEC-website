import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";
import "./globals.css";

import classNames from "classnames";
import type { Metadata } from "next";
import {
  Column,
  DataThemeProvider,
  IconProvider,
  LayoutProvider,
  ThemeInit,
  ThemeProvider,
  ToastProvider,
} from "@once-ui-system/core";

import { fonts } from "../resources/once-ui.config";

export const metadata: Metadata = {
  title: "EESTEC LC Sarajevo",
  description: "Official website for EESTEC LC Sarajevo",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Column
      as="html"
      lang="en"
      suppressHydrationWarning
      className={classNames(
        fonts.primary.variable,
        fonts.secondary.variable,
        fonts.tertiary.variable,
        fonts.code.variable,
      )}
    >
      <head>
        <ThemeInit
          config={{
            theme: "light",
            brand: "red",
            accent: "red",
            neutral: "slate",
            solid: "contrast",
            "solid-style": "flat",
            border: "soft",
            surface: "filled",
            transition: "all",
            scaling: "100",
            "viz-style": "gradient",
          }}
        />
      </head>
      <LayoutProvider>
        <ThemeProvider>
          <DataThemeProvider>
            <ToastProvider>
              <IconProvider>
                <Column
                  background="page"
                  as="body"
                  fillWidth
                  margin="0"
                  padding="0"
                  style={{ minHeight: "100vh" }}
                >
                  {children}
                </Column>
              </IconProvider>
            </ToastProvider>
          </DataThemeProvider>
        </ThemeProvider>
      </LayoutProvider>
    </Column>
  );
}
