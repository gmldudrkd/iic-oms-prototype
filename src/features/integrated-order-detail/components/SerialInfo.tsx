import { useMemo } from "react";

import CopyTextButton from "@/features/integrated-order-detail/components/CopyTextButton";

import {
  OrderDetailShipmentResponse,
  OrderSearchRequestShipmentStatusesEnum,
} from "@/shared/generated/oms/types/Order";

/**
 * [기획] 주문 디테일 > Shipment Info > 시리얼 정보 노출
 * 1. category === "INTELLIGENT EYEWEAR" 제품만 시리얼이 존재 → 해당 제품이 없는 Shipment 는 섹션 자체 미노출
 * 2. 시리얼은 제품별 · 수량별 채번 → 제품 1행 아래 수량(Unit) 단위로 1줄씩 노출
 * 3. Shipment 상태가 Shipped 이후(Shipped / Delivered / Lost)일 때만 시리얼 노출
 *    - 그 전 상태(Picking Requested ~ Packed, Picking Rejected): 제품·수량 틀만 노출 + "Available after Shipped"
 *    - Canceled: 출고되지 않으므로 섹션 미노출
 *
 * API(가정): shipment item(및 bundle products / components)에 `category`, `serialNumbers: string[]` 필드 추가
 */

export const IE_CATEGORY = "INTELLIGENT EYEWEAR";

const STATUS = OrderSearchRequestShipmentStatusesEnum;
const SERIAL_VISIBLE_STATUSES: string[] = [
  STATUS.SHIPPED,
  STATUS.DELIVERED,
  STATUS.LOST,
];
const SERIAL_HIDDEN_STATUSES: string[] = [STATUS.CANCELED];

// 반품: Refunded 에서만 시리얼 노출, Canceled 는 섹션 미노출
export const RETURN_SERIAL_VISIBLE_STATUSES: string[] = ["REFUNDED"];
export const RETURN_SERIAL_HIDDEN_STATUSES: string[] = ["CANCELED"];

// 교환 회수: Inspected 이후 시리얼 노출, Canceled 는 섹션 미노출
export const EXCHANGE_SERIAL_VISIBLE_STATUSES: string[] = [
  "INSPECTED",
  "SHIPMENT_REQUESTED",
  "EXCHANGED",
];
export const EXCHANGE_SERIAL_HIDDEN_STATUSES: string[] = ["CANCELED"];

// 교환 출고 · 재출고: 일반 출고와 동일 (Shipped / Delivered / Lost 노출, Canceled 미노출)
export const SHIPMENT_SERIAL_VISIBLE_STATUSES = SERIAL_VISIBLE_STATUSES;
export const SHIPMENT_SERIAL_HIDDEN_STATUSES = SERIAL_HIDDEN_STATUSES;

interface SerialSource {
  sku?: string;
  productName?: string;
  category?: string;
  serialNumbers?: string[];
  shipmentQuantity?: number;
  quantity?: number;
}

interface SerialRow {
  key: string;
  sku: string;
  productName: string;
  quantity: number;
  serials: (string | null)[];
}

const asSource = (v: unknown) => v as SerialSource;

export const getSerialRows = (
  shipment: OrderDetailShipmentResponse,
): SerialRow[] => {
  const rows: SerialRow[] = [];

  shipment.items.forEach((item) => {
    const candidates: { src: SerialSource; qty: number; key: string }[] = [
      {
        src: asSource(item),
        qty: item.shipmentQuantity - item.canceledQuantity,
        key: item.shipmentItemId,
      },
      ...(item.products ?? []).map((p, i) => ({
        src: asSource(p),
        qty: asSource(p).shipmentQuantity ?? asSource(p).quantity ?? 1,
        key: `${item.shipmentItemId}-p${i}`,
      })),
      ...(item.components ?? []).map((c, i) => ({
        src: asSource(c),
        qty: asSource(c).shipmentQuantity ?? asSource(c).quantity ?? 1,
        key: `${item.shipmentItemId}-c${i}`,
      })),
    ];

    candidates.forEach(({ src, qty, key }) => {
      if (src.category?.toUpperCase() !== IE_CATEGORY || qty <= 0) return;
      const serials = Array.from(
        { length: qty },
        (_, i) => src.serialNumbers?.[i] ?? null,
      );
      rows.push({
        key,
        sku: src.sku ?? "-",
        productName: src.productName ?? "-",
        quantity: qty,
        serials,
      });
    });
  });

  return rows;
};

export default function SerialInfo({
  shipment,
}: {
  shipment: OrderDetailShipmentResponse;
}) {
  const rows = useMemo(() => getSerialRows(shipment), [shipment]);
  const statusName = shipment.status.name;

  if (rows.length === 0 || SERIAL_HIDDEN_STATUSES.includes(statusName))
    return null;

  return (
    <SerialTable
      rows={rows}
      isVisible={SERIAL_VISIBLE_STATUSES.includes(statusName)}
      className="border-t border-solid border-[#E0E0E0] px-[24px] py-[20px]"
    />
  );
}

/**
 * 반품 상세용 시리얼 rows
 * - 반품 item 의 category 가 IE 인 경우만, 반품 수량만큼 Unit 행 생성
 * - 반품 상태가 Refunded 일 때 시리얼 노출 (그 전: "Available after Refunded", Canceled: 미노출)
 * API(가정): ReturnDetailOrderItemResponse 에 `category`, `serialNumbers: string[]`(반품되는 unit 의 시리얼) 추가
 */
export const getReturnSerialRows = (
  items: {
    sku?: string;
    productCode: string;
    productName: string;
    quantity: number;
  }[],
): SerialRow[] =>
  items.flatMap((item, index) => {
    const src = asSource(item);
    if (src.category?.toUpperCase() !== IE_CATEGORY || item.quantity <= 0)
      return [];
    return [
      {
        key: `${item.productCode}-${index}`,
        sku: item.sku ?? "-",
        productName: item.productName,
        quantity: item.quantity,
        serials: Array.from(
          { length: item.quantity },
          (_, i) => src.serialNumbers?.[i] ?? null,
        ),
      },
    ];
  });

/** 교환(회수/출고) · 재출고 item 도 반품과 같은 형태(sku, productName, quantity + category, serialNumbers) */
export const getClaimSerialRows = getReturnSerialRows;

/**
 * 같은 SKU 는 한 묶음으로 합침 (예: 렌즈 포함 / 미포함 IE 01 이 한 출고에 같이 나가는 경우)
 * → Unit 은 SKU 기준으로 1/N ~ N/N 연번
 */
const mergeRowsBySku = (rows: SerialRow[]): SerialRow[] => {
  const merged = new Map<string, SerialRow>();
  rows.forEach((row) => {
    const prev = merged.get(row.sku);
    if (!prev) {
      merged.set(row.sku, { ...row, serials: [...row.serials] });
      return;
    }
    prev.quantity += row.quantity;
    prev.serials.push(...row.serials);
  });
  return Array.from(merged.values());
};

export function SerialTable({
  rows,
  isVisible,
  availableAfter = "Shipped",
  className = "",
}: {
  rows: SerialRow[];
  isVisible: boolean;
  /** 시리얼 노출 기준 상태명 (주문: Shipped / 반품: Refunded) */
  availableAfter?: string;
  className?: string;
}) {
  if (rows.length === 0) return null;
  const mergedRows = mergeRowsBySku(rows);
  const totalUnits = mergedRows.reduce((sum, r) => sum + r.quantity, 0);

  return (
    <div className={className}>
      <div className="mb-[12px] flex items-center gap-[8px]">
        <h3 className="text-[14px] font-bold text-text-primary">Serial No</h3>
        <span className="text-[12px] text-text-secondary">
          {IE_CATEGORY} · {totalUnits} unit{totalUnits > 1 ? "s" : ""}
        </span>
      </div>

      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr className="bg-[#F5F5F5] text-left text-[12px] text-text-secondary">
            <th className="w-[160px] border border-solid border-[#E0E0E0] px-[12px] py-[8px] font-medium">
              SKU Code
            </th>
            <th className="border border-solid border-[#E0E0E0] px-[12px] py-[8px] font-medium">
              Product Name
            </th>
            <th className="w-[80px] border border-solid border-[#E0E0E0] px-[12px] py-[8px] text-center font-medium">
              Unit
            </th>
            <th className="w-[320px] border border-solid border-[#E0E0E0] px-[12px] py-[8px] font-medium">
              Serial No
            </th>
          </tr>
        </thead>
        <tbody>
          {mergedRows.map((row) =>
            row.serials.map((serial, unitIndex) => (
              <tr key={`${row.key}-${unitIndex}`}>
                {unitIndex === 0 && (
                  <>
                    <td
                      rowSpan={row.quantity}
                      className="border border-solid border-[#E0E0E0] px-[12px] py-[8px] align-top"
                    >
                      {row.sku}
                    </td>
                    <td
                      rowSpan={row.quantity}
                      className="border border-solid border-[#E0E0E0] px-[12px] py-[8px] align-top"
                    >
                      {row.productName}
                    </td>
                  </>
                )}
                <td className="border border-solid border-[#E0E0E0] px-[12px] py-[8px] text-center text-text-secondary">
                  {unitIndex + 1} / {row.quantity}
                </td>
                <td className="border border-solid border-[#E0E0E0] px-[12px] py-[4px]">
                  {isVisible && serial ? (
                    <div className="flex items-center justify-between">
                      <span className="font-mono">{serial}</span>
                      <CopyTextButton
                        text={serial}
                        className="!p-[4px] [&_svg]:!text-[16px]"
                      />
                    </div>
                  ) : (
                    <span className="text-text-disabled">
                      {isVisible ? "-" : `Available after ${availableAfter}`}
                    </span>
                  )}
                </td>
              </tr>
            )),
          )}
        </tbody>
      </table>
    </div>
  );
}
