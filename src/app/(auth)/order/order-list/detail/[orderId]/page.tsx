import PageClient from "@/app/(auth)/order/order-list/detail/[orderId]/PageClient";

export function generateStaticParams() {
  return [
    { orderId: "ord-20250201-001" },
    { orderId: "ord-20250201-002" },
    { orderId: "ord-20250201-003" },
    { orderId: "ord-20250201-004" },
    { orderId: "ord-20250201-005" },
    { orderId: "ord-20250201-006" },
    { orderId: "ord-20250201-007" },
    { orderId: "ord-20250201-008" },
    { orderId: "ord-20250201-009" },
    { orderId: "ord-20250201-010" },
    { orderId: "ord-20250201-011" },
    { orderId: "ord-20250201-012" },
    { orderId: "ord-20250201-013" },
    { orderId: "ord-20250201-014" },
    { orderId: "ord-20250201-018" },
    { orderId: "ord-20250201-019" },
    { orderId: "ord-20250201-020" },
    { orderId: "ord-20250201-023" },
    // 프로모션(GWP) 적용 Pending 주문 — 스펙 문서 링크는 대문자 ID 사용
    { orderId: "ord-20250201-024" },
    { orderId: "ORD-20250201-024" },
    { orderId: "ord-20250201-025" },
    { orderId: "ord-20250201-026" },
    { orderId: "ord-20250201-027" },
    { orderId: "ord-20250201-028" },
    { orderId: "ord-20250201-029" },
    { orderId: "ord-20250201-030" },
    { orderId: "ord-20250201-031" },
    { orderId: "ord-20250201-032" },
  ];
}

export default function Page() {
  return <PageClient />;
}
