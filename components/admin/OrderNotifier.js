"use client";
import { useEffect, useState } from "react";

export default function OrderNotifier() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const playChime = () => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.15); // A5
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
      } catch (e) {
        console.log("Chime notification silenced or blocked by browser:", e);
      }
    };

    const checkOrders = async () => {
      try {
        const res = await fetch("/api/orders/count");
        if (!res.ok) return;
        const data = await res.json();
        if (!Number.isInteger(data.count)) return;

        // Agar database mein naya order aaya hai
        if (data.count > count && count !== 0) {
          playChime();
          // Use non-blocking custom visual notification or notification toast if available
        }
        setCount(data.count);
      } catch (err) {
        console.error("Alert check failed");
      }
    };

    const timer = setInterval(checkOrders, 30000); // Har 30 sec baad check karein
    return () => clearInterval(timer);
  }, [count]);

  return null;
}
