import React, { useEffect, useRef } from "react";

export default function App() {
  const ref = useRef(null);

  useEffect(() => {
    let cleanup;

    import("nextgenNotifications/NotificationsApp").then(m => {
      cleanup = m.mount(ref.current);
    });

    return () => cleanup && cleanup();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>📊 Legacy Dashboard (React 16)</h1>

      <div
        ref={ref}
        style={{ border: "1px solid #ddd", padding: 12 }}
      />
    </div>
  );
}