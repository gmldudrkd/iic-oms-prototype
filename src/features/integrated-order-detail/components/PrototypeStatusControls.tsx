import { ExpandLess, ExpandMore, Tune } from "@mui/icons-material";
import { Button, MenuItem, Paper, Select } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useState } from "react";

import { STORE_PICKUP_STATUSES } from "@/features/integrated-order-detail/components/StorePickupInfo";
import { useGetExchangeDetail } from "@/features/integrated-order-detail/hooks/useGetExchangeDetail";
import { useGetOrderDetail } from "@/features/integrated-order-detail/hooks/useGetOrderDetail";
import { useGetReshipmentDetail } from "@/features/integrated-order-detail/hooks/useGetReshipmentDetail";
import { useGetReturnDetail } from "@/features/integrated-order-detail/hooks/useGetReturnDetail";

import {
  ExchangeDetailResponse,
  ExchangeSearchRequestExchangeStatusesEnum,
} from "@/shared/generated/oms/types/Exchange";
import { OrderSearchRequestShipmentStatusesEnum } from "@/shared/generated/oms/types/Order";
import { ReturnSearchRequestReturnStatusesEnum } from "@/shared/generated/oms/types/Return";
import { queryKeys } from "@/shared/queryKeys";

/**
 * [프로토타입 전용] 상세 화면 상태 변경 패널
 * - 셀렉트로 Shipment / Store Pickup / Return / Exchange / Reshipment 상태를 바꾸면
 *   react-query 캐시의 status 만 교체 → 시리얼 표 · 상태 칩 · 버튼이 기존 조건대로 다시 그려짐
 * - 트래킹 번호 등 다른 필드는 바꾸지 않음. 새로고침 또는 Reset 시 원래 목데이터로 복원
 * - NEXT_PUBLIC_PROTOTYPE_MODE=true 일 때만 노출
 */

type ActiveType =
  | "order"
  | "return"
  | "exchange"
  | "reshipment"
  | "log-history";
interface Status {
  name: string;
  description?: string;
}
interface WithStatus {
  status: Status;
}

const toTitle = (v: string) =>
  v
    .toLowerCase()
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
const toStatus = (name: string): Status => ({
  name,
  description: toTitle(name),
});

const SHIPMENT = Object.values(OrderSearchRequestShipmentStatusesEnum);
const STORE_PICKUP = STORE_PICKUP_STATUSES;
const RETURN = Object.values(ReturnSearchRequestReturnStatusesEnum);
const EXCHANGE = Object.values(ExchangeSearchRequestExchangeStatusesEnum);

interface Control {
  key: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

export default function PrototypeStatusControls({
  activeType,
}: {
  activeType: ActiveType;
}) {
  const { orderId } = useParams<{ orderId: string }>();
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(true);

  const { data: order } = useGetOrderDetail(orderId);
  const { data: returns } = useGetReturnDetail(orderId);
  const { data: exchangeData } = useGetExchangeDetail(orderId);
  // 교환 상세 API 는 주문 기준 배열 반환
  const exchanges = exchangeData as unknown as
    | ExchangeDetailResponse[]
    | undefined;
  const { data: reshipments } = useGetReshipmentDetail(orderId);

  // 캐시 데이터 안의 특정 항목 status 교체 (불변 업데이트)
  const patch = <T,>(key: readonly unknown[], updater: (old: T) => T) =>
    queryClient.setQueryData<T>(key, (old) => (old ? updater(old) : old));

  const setInList = <T extends WithStatus>(
    list: T[],
    index: number,
    name: string,
  ) => list.map((v, i) => (i === index ? { ...v, status: toStatus(name) } : v));

  const controls: Control[] = [];

  if (activeType === "order" && order) {
    order.shipments?.forEach((shipment, i) =>
      controls.push({
        key: `shipment-${shipment.id}`,
        label: `Shipment #${shipment.shipmentNo}`,
        value: shipment.status.name,
        options: SHIPMENT,
        onChange: (v) =>
          patch<typeof order>(queryKeys.orderDetail(orderId), (old) => ({
            ...old,
            shipments: setInList(old.shipments, i, v),
          })),
      }),
    );
    order.storePickups?.forEach((pickup, i) =>
      controls.push({
        key: `pickup-${pickup.id}`,
        label: `Store Pickup #${pickup.id}`,
        value: pickup.status.name,
        options: STORE_PICKUP,
        onChange: (v) =>
          patch<typeof order>(queryKeys.orderDetail(orderId), (old) => ({
            ...old,
            storePickups: setInList(old.storePickups, i, v),
          })),
      }),
    );
  }

  if (activeType === "return" && Array.isArray(returns)) {
    returns.forEach((ret, i) =>
      controls.push({
        key: `return-${ret.returnId}`,
        label: `Return #${ret.returnNo}`,
        value: ret.status.name,
        options: RETURN,
        onChange: (v) =>
          patch<typeof returns>(queryKeys.returnDetail(orderId), (old) =>
            setInList(old, i, v),
          ),
      }),
    );
  }

  if (activeType === "exchange" && Array.isArray(exchanges)) {
    exchanges.forEach((exc, i) => {
      controls.push({
        key: `exchange-${exc.exchangeId}`,
        label: `Exchange #${exc.exchangeNo}`,
        value: exc.status.name,
        options: EXCHANGE,
        onChange: (v) =>
          patch<typeof exchanges>(queryKeys.exchangeDetail(orderId), (old) =>
            setInList(old, i, v),
          ),
      });
      exc.shipments.forEach((shipment, j) =>
        controls.push({
          key: `exchange-shipment-${shipment.shipmentId}`,
          label: `└ 교환 출고 #${shipment.shipmentNo}`,
          value: shipment.status.name,
          options: SHIPMENT,
          onChange: (v) =>
            patch<typeof exchanges>(queryKeys.exchangeDetail(orderId), (old) =>
              old.map((e, ei) =>
                ei === i
                  ? { ...e, shipments: setInList(e.shipments, j, v) }
                  : e,
              ),
            ),
        }),
      );
    });
  }

  if (activeType === "reshipment" && Array.isArray(reshipments)) {
    reshipments.forEach((rs, i) =>
      controls.push({
        key: `reshipment-${rs.reshipmentId}`,
        label: `Reshipment #${rs.reshipmentNo}`,
        value: rs.status.name,
        options: SHIPMENT,
        onChange: (v) =>
          patch<typeof reshipments>(
            queryKeys.reshipmentDetail(orderId),
            (old) => setInList(old, i, v),
          ),
      }),
    );
  }

  const handleReset = () => {
    [
      queryKeys.orderDetail(orderId),
      queryKeys.returnDetail(orderId),
      queryKeys.exchangeDetail(orderId),
      queryKeys.reshipmentDetail(orderId),
    ].forEach((queryKey) => queryClient.invalidateQueries({ queryKey }));
  };

  if (controls.length === 0) return null;

  return (
    <Paper
      elevation={6}
      className="fixed bottom-[24px] right-[96px] z-[1200] w-[460px] overflow-hidden !rounded-[8px] border border-solid border-[#F2C94C]"
    >
      <button
        type="button"
        className="flex w-full items-center gap-[8px] bg-[#FFF8E1] px-[16px] py-[10px] text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Tune className="!text-[18px] text-text-secondary" />
        <span className="text-[13px] font-bold">Prototype · 상태 변경</span>
        <span className="text-[11px] text-text-secondary">시나리오 확인용</span>
        <span className="ml-auto">
          {isOpen ? <ExpandMore /> : <ExpandLess />}
        </span>
      </button>

      {isOpen && (
        <div className="flex max-h-[50vh] flex-col gap-[10px] overflow-y-auto px-[16px] py-[12px]">
          {controls.map((c) => (
            <label key={c.key} className="flex items-center gap-[8px]">
              <span className="min-w-0 flex-1 break-all text-[12px] text-text-secondary">
                {c.label}
              </span>
              <Select
                size="small"
                value={c.value}
                onChange={(e) => c.onChange(e.target.value)}
                className="w-[160px] shrink-0 !text-[12px]"
              >
                {c.options.map((o) => (
                  <MenuItem key={o} value={o} className="!text-[12px]">
                    {toTitle(o)}
                  </MenuItem>
                ))}
              </Select>
            </label>
          ))}
          <Button
            size="small"
            variant="text"
            onClick={handleReset}
            className="self-end"
          >
            Reset
          </Button>
        </div>
      )}
    </Paper>
  );
}
