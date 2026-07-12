import { useRenderer, useKeyboard } from "@opentui/react";
import { useState, useEffect } from "react";

function WelcomeBanner() {
  return (
    <box flexDirection="column" alignItems="center" padding={1}>
      <text>
        <strong>LITECODE</strong>
      </text>
      <text fg="gray">v0.1.0</text>
    </box>
  );
}

function StatusBox({ label, status }: { label: string; status: string }) {
  return (
    <box flexDirection="row" padding={1} border>
      <text>
        <strong>{label}</strong>: {status}
      </text>
    </box>
  );
}

function App() {
  const renderer = useRenderer();
  const [serverStatus, setServerStatus] = useState("checking...");

  useKeyboard((key) => {
    if (key.name === "q" || (key.name === "c" && key.ctrl)) {
      renderer.destroy();
    }
  });

  useEffect(() => {
    const checkServer = async () => {
      try {
        const res = await fetch("http://localhost:3000/health");
        if (res.ok) {
          setServerStatus("running");
        } else {
          setServerStatus("error");
        }
      } catch {
        setServerStatus("offline");
      }
    };

    checkServer();
    const interval = setInterval(checkServer, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <box flexDirection="column" width="100%" height="100%" padding={1}>
      <WelcomeBanner />

      <box flexDirection="column" gap={1} padding={1}>
        <StatusBox label="Server" status={serverStatus} />
        <StatusBox label="CLI" status="running" />
      </box>

      <box flexDirection="column" padding={1}>
        <text>
          <strong>Commands:</strong>
        </text>
          <text fg="gray">  q / Ctrl+C - Exit</text>
      </box>
    </box>
  );
}

export { App };
