import { Chip, ThemeProvider } from "@mui/material";
import { DataGrid, GridColDef, GridRowModel } from "@mui/x-data-grid";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useMemo } from "react";

import OrderInfoWrapper from "@/features/integrated-order-detail/components/OrderInfoWrapper";
import {
  IE_CATEGORY,
  SerialTable,
} from "@/features/integrated-order-detail/components/SerialInfo";
import { LIST_COLUMNS_STORE_PICKUP } from "@/features/integrated-order-detail/modules/columns";
import { getRecipientPhone } from "@/features/integrated-order-detail/modules/utils";
import { DATA_GRID_STYLES } from "@/features/integrated-order-list/modules/styles";

import {
  Cell,
  DetailGrid,
  DetailGridSingle,
} from "@/shared/components/table/tableStyle";
import {
  OrderDetailResponse,
  OrderDetailStorePickupResponse,
} from "@/shared/generated/oms/types/Order";
import { queryKeys } from "@/shared/queryKeys";
import { useTimezoneStore } from "@/shared/stores/useTimezoneStore";
import { MUIDataGridTheme } from "@/shared/styles/theme";
import { getLocalTime } from "@/shared/utils/formatDate";
import { getDefaultImageUrl } from "@/shared/utils/imageUtils";

/**
 * [기획] 주문 디테일 > Store Pickup Info (Receive Method = Store Pickup)
 * - 화면 구조는 iic-oms-frontend StorePickupInfo 와 동일
 *   (상품 그리드 → Shipping Status → Recipient Name / No)
 * - INTELLIGENT EYEWEAR 시리얼: 상품 그리드와 Shipping Status 사이에 노출
 *   - Completed(고객 픽업 완료)일 때만 시리얼 조회 가능
 *   - Pickup Requested / Shipped / Prepared: 제품·수량 행만 + "Available after Completed"
 *   - Canceled: 섹션 미노출
 * API(가정): storePickups[].items 에 `category`, `serialNumbers: string[]` 추가
 */

// Store Pickup 상태값 (OrderSearchRequestStorePickupStatusesEnum 과 동일)
export const STORE_PICKUP_STATUSES = [
  "PICKUP_REQUESTED",
  "SHIPPED",
  "PREPARED",
  "COMPLETED",
  "CANCELED",
];
const PICKUP_SERIAL_VISIBLE: string[] = ["COMPLETED"];
const PICKUP_SERIAL_HIDDEN: string[] = ["CANCELED"];

type PickupItem = OrderDetailStorePickupResponse["items"][number] & {
  category?: string;
  serialNumbers?: string[];
};

export default function StorePickupInfo() {
  const { orderId } = useParams<{ orderId: string }>();
  const queryClient = useQueryClient();
  const data = queryClient.getQueryData<OrderDetailResponse>(
    queryKeys.orderDetail(orderId),
  );

  return (
    <OrderInfoWrapper title="Store Pickup Info">
      {data?.storePickups?.map((storePickup) => (
        <StorePickupInfoItem
          key={storePickup.id}
          storePickup={storePickup}
          data={data}
        />
      ))}
    </OrderInfoWrapper>
  );
}

function StorePickupInfoItem({
  storePickup,
  data,
}: {
  storePickup: OrderDetailStorePickupResponse;
  data: OrderDetailResponse;
}) {
  const { timezone } = useTimezoneStore();
  const items = storePickup.items as PickupItem[];
  const statusName = storePickup.status.name;

  // 주문 item 의 products / components 를 펼쳐 실제 FE 와 같은 행 구성
  const rows = useMemo(() => {
    const orderItems = new Map(data.items.map((i) => [i.orderItemId, i]));
    return items.flatMap((item, itemIndex): GridRowModel[] => {
      const matched = orderItems.get(item.orderItemId);
      const no = itemIndex + 1;
      const subs = [
        ...(matched?.products ?? []).map((p) => ({ ...p, isComponent: false })),
        ...(matched?.components ?? []).map((c) => ({
          ...c,
          isComponent: true,
        })),
      ];
      const base = {
        no,
        image: `${getDefaultImageUrl(item.thumbnailUrl)}?${no}`,
        quantity: item.quantity,
      };
      if (subs.length === 0) {
        return [
          {
            ...base,
            id: `item-${itemIndex}`,
            skuCode: item.sku,
            productName: item.productName,
            sapCode: item.productCode,
            sapName: item.productName,
          },
        ];
      }
      return subs.map((sub, subIndex) => ({
        ...base,
        id: `item-${itemIndex}-${subIndex}`,
        image: sub.isComponent ? null : base.image,
        skuCode: sub.isComponent ? sub.sku : item.sku,
        productName: sub.isComponent ? sub.productName : item.productName,
        sapCode: sub.productCode,
        sapName: sub.productName,
      }));
    });
  }, [items, data.items]);

  const serialRows = useMemo(
    () =>
      items
        .filter(
          (item) =>
            item.category?.toUpperCase() === IE_CATEGORY && item.quantity > 0,
        )
        .map((item) => ({
          key: item.storePickupItemId,
          sku: item.sku,
          productName: item.productName ?? "-",
          quantity: item.quantity,
          serials: Array.from(
            { length: item.quantity },
            (_, i) => item.serialNumbers?.[i] ?? null,
          ),
        })),
    [items],
  );

  return (
    <div>
      <ThemeProvider theme={MUIDataGridTheme}>
        <div className="p-[24px]">
          <DataGrid
            rows={rows}
            columns={LIST_COLUMNS_STORE_PICKUP as GridColDef[]}
            disableColumnMenu
            disableRowSelectionOnClick
            disableColumnFilter
            disableColumnSelector
            disableColumnSorting
            disableColumnResize
            disableDensitySelector
            hideFooter
            rowSpanning
            sx={DATA_GRID_STYLES}
          />
        </div>
      </ThemeProvider>

      {/* INTELLIGENT EYEWEAR 시리얼 (Completed 에서만 노출) */}
      {!PICKUP_SERIAL_HIDDEN.includes(statusName) && (
        <SerialTable
          rows={serialRows}
          isVisible={PICKUP_SERIAL_VISIBLE.includes(statusName)}
          availableAfter="Completed"
          className="border-t border-solid border-[#E0E0E0] px-[24px] py-[20px]"
        />
      )}

      <DetailGridSingle>
        <div className="border-t border-solid border-[#E0E0E0]">
          <h3>Shipping Status</h3>
          <Cell>
            <Chip
              label={storePickup.status.description}
              sx={{ color: "white", bgcolor: "var(--color-storePickup)" }}
            />
            <span className="ml-[17px] text-[13px] text-text-secondary">
              {getLocalTime(storePickup.updatedAt, timezone)}
            </span>
          </Cell>
        </div>
      </DetailGridSingle>

      <DetailGrid>
        <div>
          <h3>Recipient Name</h3>
          <Cell>{data.recipient.fullName}</Cell>
        </div>
        <div>
          <h3>Recipient No</h3>
          <Cell>
            {getRecipientPhone(
              data.recipient?.phoneCountryNo,
              data.recipient?.phone ?? "",
            )}
          </Cell>
        </div>
      </DetailGrid>
    </div>
  );
}
