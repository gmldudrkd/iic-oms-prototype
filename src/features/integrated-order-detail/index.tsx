import InfoExchange from "@/features/integrated-order-detail/components/InfoExchange";
import InfoLogHistory from "@/features/integrated-order-detail/components/InfoLogHistory";
import InfoOrder from "@/features/integrated-order-detail/components/InfoOrder";
import InfoReshipment from "@/features/integrated-order-detail/components/InfoReshipment";
import InfoReturn from "@/features/integrated-order-detail/components/InfoReturn";
import PrototypeStatusControls from "@/features/integrated-order-detail/components/PrototypeStatusControls";
import Tab from "@/features/integrated-order-detail/components/Tab";

const isPrototype = process.env.NEXT_PUBLIC_PROTOTYPE_MODE === "true";

export default function OrderDetail({
  activeType,
  setActiveType,
}: {
  activeType: "order" | "return" | "exchange" | "reshipment" | "log-history";
  setActiveType: (
    activeType: "order" | "return" | "exchange" | "reshipment" | "log-history",
  ) => void;
}) {
  return (
    <div className="flex flex-col gap-[24px]">
      {/* InfoTab */}
      <Tab activeType={activeType} setActiveType={setActiveType} />
      {activeType === "order" && <InfoOrder />}
      {activeType === "return" && <InfoReturn />}
      {activeType === "exchange" && <InfoExchange />}
      {activeType === "reshipment" && <InfoReshipment />}
      {activeType === "log-history" && <InfoLogHistory />}
      {/* 프로토타입 전용: 상태 셀렉트로 화면 동적 변경 */}
      {isPrototype && <PrototypeStatusControls activeType={activeType} />}
    </div>
  );
}
