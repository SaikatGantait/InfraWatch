import { useEffect, useState } from "react";
import { Client } from "@stomp/stompjs";

export const useWebSocket = (url) => {
  const [metric, setMetric] = useState(null);

  useEffect(() => {
    const client = new Client({
      brokerURL: url,
      reconnectDelay: 5000,
      onConnect: () => {
        console.log("✅ Connected to WebSocket");
        client.subscribe("/topic/metrics", (message) => {
          setMetric(JSON.parse(message.body));
        });
      },
      onStompError: (frame) => {
        console.error("STOMP error:", frame);
      },
    });

    client.activate();
    return () => client.deactivate();
  }, [url]);

  return metric;
};
