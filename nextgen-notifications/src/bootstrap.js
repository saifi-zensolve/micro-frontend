import React from "react";
import ReactDOM from "react-dom/client";
import Notifications from "./Notifications";

export function mount(el) {
  const root = ReactDOM.createRoot(el);
  root.render(<Notifications />);

  return () => root.unmount();
}