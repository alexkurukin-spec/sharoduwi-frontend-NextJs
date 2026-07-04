"use client";

import dynamic from "next/dynamic";
import type { AdvancedFloatingBalloonsARProps } from "@/components/product/AdvancedFloatingBalloonsAR";

/**
 * Клиентская обёртка для AR-примерки.
 *
 * Тяжёлая WebGL/WebXR-сцена (three.js) грузится динамически с `ssr: false`,
 * поэтому не попадает в серверный рендер и в first-load JS страницы товара —
 * бандл подтягивается только когда пользователь открывает превью.
 */
const AdvancedFloatingBalloonsAR = dynamic(
  () => import("@/components/product/AdvancedFloatingBalloonsAR"),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-14 w-full animate-pulse"
        style={{
          borderRadius: "var(--r-md, 22px)",
          background:
            "linear-gradient(100deg, var(--pink-soft,#FFD4E9), var(--sky-soft,#CBEEFF))",
        }}
      />
    ),
  }
);

export function BalloonsARClient(props: AdvancedFloatingBalloonsARProps) {
  return <AdvancedFloatingBalloonsAR {...props} />;
}
