// Active-child context — lets every screen read the currently selected child's view
// of the app (Instagram-style profile switching between siblings).

import { createContext, useContext } from "react";
import { getParentApp, type ParentApp, type ParentChildId } from "@hatua/demo-data";

export const ChildContext = createContext<ParentChildId>("leo");

export function useParentApp(): ParentApp {
  return getParentApp(useContext(ChildContext));
}

export function useActiveChild(): ParentChildId {
  return useContext(ChildContext);
}
