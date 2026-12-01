import React from "react";
import { TermComponentDef } from "../types";

let REGISTRY: Map<string, TermComponentDef> | null = null;

function getRegistry(): Map<string, TermComponentDef> {
  if (!REGISTRY) {
    REGISTRY = new Map<string, TermComponentDef>();
  }
  return REGISTRY;
}

export function registerTermComponent(def: TermComponentDef) {
  getRegistry().set(def.id, def);
}

export function getTermComponent(id: string): TermComponentDef | undefined {
  return getRegistry().get(id);
}

export function getTermComponentOrFallback(id: string): TermComponentDef {
  return (
    getRegistry().get(id) || {
      id: "fallback",
      component: () =>
        React.createElement(
          "div",
          {
            className:
              "flex h-20 w-full items-center justify-center rounded-lg bg-bg-card text-xs text-text-tertiary ring-1 ring-bg-overlay",
          },
          `组件未注册: ${id}`
        ),
      code: { full: "", html: "", css: "", js: "" },
    }
  );
}
