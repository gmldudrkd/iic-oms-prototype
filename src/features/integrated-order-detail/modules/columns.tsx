import { Chip, Tooltip } from "@mui/material";
import {
  GridColDef,
  GridRenderCellParams,
  GridRowModel,
} from "@mui/x-data-grid-pro";

import GiftCardSerialLink from "@/shared/components/GiftCardSerialLink";
import { OrderItemComponent } from "@/shared/generated/oms/types/common";
import { OrderDetailOrderItemResponse } from "@/shared/generated/oms/types/Order";
import {
  renderCellImage,
  renderCellSpanningNullCheck,
} from "@/shared/utils/renderCell";
import { convertToPrice } from "@/shared/utils/stringUtils";

/**
 * ------------------------------------------------------------
 * Order
 * ------------------------------------------------------------
 */

/**
 * Product Name 셀 렌더러
 * 프로모션 접수 여부는 P 태그 대신 Category 컬럼(GWP / PACKAGE)과 주문 Tags(Promotion)로 확인한다
 * bundle 하위 제품의 "└" prefix는 제품명 앞에 유지
 */
const renderCellProductName = (params: GridRenderCellParams) => {
  const value = String(params.row.productName ?? "").split("^")[0];
  const display = !value || value === "null" ? "-" : value;

  return (
    <div key={params.row.id}>
      <span>{display}</span>
    </div>
  );
};

export const LIST_COLUMNS_PRODUCT_GROUPING = [
  {
    groupId: "orderQty",
    headerName: "Order Qty",
    children: [
      { field: "orderedQuantity" },
      { field: "canceledQuantity" },
      { field: "shipmentQuantity" },
    ],
  },
  {
    groupId: "claimQty",
    headerName: "Claim Qty",
    children: [{ field: "returnedQuantity" }, { field: "reshippedQuantity" }],
  },
];

// Ordered Product Info columns
export const LIST_COLUMNS_PRODUCT: GridColDef[] = [
  { field: "no", headerName: "No.", width: 50 },
  {
    field: "image",
    headerName: "Image",
    width: 70,
    renderCell: (params: GridRenderCellParams) =>
      renderCellImage({ value: params.value as string }),
  },
  {
    field: "category",
    headerName: "Category",
    flex: 1,
    minWidth: 110,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "category"),
  },
  {
    field: "skuCode",
    headerName: "SKU Code",
    flex: 1,
    minWidth: 150,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "skuCode"),
  },
  {
    field: "productName",
    headerName: "Product Name",
    flex: 2,
    minWidth: 200,
    renderCell: renderCellProductName,
  },
  {
    field: "sapCode",
    headerName: "SAP Code",
    flex: 1,
    minWidth: 120,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "sapCode"),
  },
  {
    field: "sapName",
    headerName: "SAP Name",
    flex: 1.5,
    minWidth: 150,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "sapName"),
  },
  {
    field: "orderedQuantity",
    flex: 1,
    minWidth: 100,
    renderHeader: () => {
      return (
        <Tooltip title="The quantity ordered by the customer">
          <span className="underline decoration-dotted">Ordered</span>
        </Tooltip>
      );
    },
    renderCell: (params: GridRenderCellParams) => {
      const orderedQuantity = params.row.orderedQuantity.split("^")[0];

      return (
        <div key={params.row.id}>
          <span>{orderedQuantity || "-"}</span>
        </div>
      );
    },
  },
  {
    field: "shipmentQuantity",
    flex: 1,
    minWidth: 100,
    renderHeader: () => {
      return (
        <Tooltip title="The total quantity requested or shipped for outbound processing">
          <span className="underline decoration-dotted">Shipment</span>
        </Tooltip>
      );
    },
    renderCell: (params: GridRenderCellParams) => {
      const shipmentQuantity = params.row.shipmentQuantity.split("^")[0];

      return (
        <div key={params.row.id}>
          <span>{shipmentQuantity || "-"}</span>
        </div>
      );
    },
  },
  {
    field: "canceledQuantity",
    flex: 1,
    minWidth: 100,
    renderHeader: () => {
      return (
        <Tooltip title="The quantity canceled by customer or operator">
          <span className="underline decoration-dotted">Canceled</span>
        </Tooltip>
      );
    },
    renderCell: (params: GridRenderCellParams) => {
      const canceledQuantity = params.row.canceledQuantity.split("^")[0];

      return (
        <div key={params.row.id}>
          <span>{canceledQuantity || "-"}</span>
        </div>
      );
    },
  },
  {
    field: "returnedQuantity",
    flex: 1,
    minWidth: 100,
    renderHeader: () => {
      return (
        <Tooltip title="The quantity returned by the customer or operator (incl., return for exchanging)">
          <span className="underline decoration-dotted">Returned</span>
        </Tooltip>
      );
    },
    renderCell: (params: GridRenderCellParams) => {
      const returnedQuantity = params.row.returnedQuantity.split("^")[0];

      return (
        <div key={params.row.id}>
          <span>{returnedQuantity || "-"}</span>
        </div>
      );
    },
  },
  {
    field: "reshippedQuantity",
    flex: 1,
    minWidth: 100,
    renderHeader: () => {
      return (
        <Tooltip
          title={`The quantity reshipped after a return (incl., reshipments for exchanging)`}
        >
          <span className="underline decoration-dotted">Reshipped</span>
        </Tooltip>
      );
    },
    renderCell: (params: GridRenderCellParams) => {
      const reshippedQuantity = params.row.reshippedQuantity.split("^")[0];

      return (
        <div key={params.row.id}>
          <span>{reshippedQuantity || "-"}</span>
        </div>
      );
    },
  },
  {
    field: "price",
    headerName: "Price",
    flex: 1,
    minWidth: 120,
    align: "right",
    renderCell: (params: GridRenderCellParams) => {
      const raw = params.row.price;
      if (raw === null || raw === undefined) return "-";
      const price = Number(String(raw).split("^")[0]);
      if (Number.isNaN(price)) return "-";
      return convertToPrice(price, params.row.currency);
    },
  },
  {
    field: "subTotal",
    headerName: "Subtotal",
    flex: 1,
    minWidth: 120,
    align: "right",
    renderCell: (params: GridRenderCellParams) => {
      const subTotal = Number(params.row.subTotal.split("^")[0]);
      return convertToPrice(subTotal, params.row.currency);
    },
  },
] as const;

// Payment Info columns
export const LIST_COLUMNS_PAYMENT: GridColDef[] = [
  { field: "no", headerName: "No.", width: 50 },
  { field: "occurredAt", headerName: "Occurred At", minWidth: 150, flex: 1 },
  {
    field: "type",
    headerName: "Type",
    minWidth: 150,
    flex: 0.5,
    renderCell: (params: GridRenderCellParams) => {
      return (
        <div
          className={`font-bold ${params.value === "Payment" ? "text-[#33691E]" : "text-[#BF360C]"}`}
        >
          {params.row.type}
        </div>
      );
    },
  },
  { field: "method", headerName: "Method", minWidth: 150, flex: 0.5 },
  {
    field: "tid",
    headerName: "TID",
    minWidth: 150,
    flex: 2,
    renderCell: (params: GridRenderCellParams) => {
      if (params.value === null || params.value === undefined) return "-";
      // 기프트카드 결제건은 TID 자리에 클릭 가능한 시리얼번호로 노출
      if (params.row.tidClickable) {
        return <GiftCardSerialLink serial={String(params.value)} />;
      }
      return params.value;
    },
  },
  {
    field: "note",
    headerName: "Note",
    minWidth: 150,
    flex: 1,
    renderCell: (params: GridRenderCellParams) => params.value || "-",
  },
  {
    field: "net",
    headerName: "Net",
    minWidth: 120,
    flex: 1,
    align: "right",
    headerAlign: "right",
    renderHeader: () => (
      <Tooltip title="(Amount-Tax)">
        <span className="underline decoration-dotted">Net</span>
      </Tooltip>
    ),
    renderCell: (params: GridRenderCellParams) => {
      return (
        <div
          className={`${params.row.type === "Payment" ? "text-[#33691E]" : "text-[#BF360C]"}`}
        >
          {convertToPrice(Number(params.row.net), params.row.currency)}
        </div>
      );
    },
  },
  {
    field: "tax",
    headerName: "Tax",
    minWidth: 120,
    flex: 1,
    align: "right",
    headerAlign: "right",
    renderCell: (params: GridRenderCellParams) => {
      return (
        <div
          className={`${params.row.type === "Payment" ? "text-[#33691E]" : "text-[#BF360C]"}`}
        >
          {convertToPrice(Number(params.row.tax), params.row.currency)}
        </div>
      );
    },
  },
  {
    field: "amount",
    headerName: "Amount",
    minWidth: 150,
    flex: 1,
    align: "right",
    renderCell: (params: GridRenderCellParams) => {
      return (
        <div
          className={`${params.row.type === "Payment" ? "text-[#33691E]" : "text-[#BF360C]"}`}
        >
          {convertToPrice(Number(params.row.amount), params.row.currency)}
        </div>
      );
    },
  },
];

// Shipment Info columns
export const LIST_COLUMNS_SHIPMENT: GridColDef[] = [
  { field: "no", headerName: "No.", width: 25 },
  {
    field: "image",
    headerName: "Image",
    width: 70,
    renderCell: (params: GridRenderCellParams) =>
      renderCellImage({ value: params.value as string }),
  },
  {
    field: "category",
    headerName: "Category",
    flex: 1,
    minWidth: 110,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "category"),
  },
  {
    field: "skuCode",
    headerName: "SKU Code",
    flex: 1,
    minWidth: 150,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "skuCode"),
  },
  {
    field: "productName",
    headerName: "Product Name",
    flex: 2,
    minWidth: 150,
    renderCell: renderCellProductName,
  },
  {
    field: "sapCode",
    headerName: "SAP Code",
    flex: 1,
    minWidth: 120,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "sapCode"),
  },
  {
    field: "sapName",
    headerName: "SAP Name",
    flex: 1,
    minWidth: 150,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "sapName"),
  },
  {
    field: "shipmentQuantity",
    renderHeader: () => {
      return (
        <div>
          Qty
          <br />
          <span className="text-[10px]">Requested</span>
        </div>
      );
    },
    flex: 1,
    minWidth: 50,
    renderCell: (params: GridRenderCellParams) => {
      const value = params.row.shipmentQuantity.split("^")[0];

      return (
        <div key={params.row.id}>
          <span>{value || "-"}</span>
        </div>
      );
    },
  },
  {
    field: "canceledQuantity",
    renderHeader: () => {
      return (
        <div>
          <br />
          <span className="text-[10px]">Canceled</span>
        </div>
      );
    },
    flex: 1,
    minWidth: 50,
    renderCell: (params: GridRenderCellParams) => {
      const value = params.row.canceledQuantity.split("^")[0];

      return (
        <div key={params.row.id}>
          <span>{value || "-"}</span>
        </div>
      );
    },
  },
  {
    field: "shippedQuantity",
    renderHeader: () => {
      return (
        <div>
          <br />
          <span className="text-[10px]">Shipped</span>
        </div>
      );
    },
    flex: 1,
    minWidth: 50,
    renderCell: (params: GridRenderCellParams) => {
      const value = params.row.shippedQuantity.split("^")[0];

      return (
        <div key={params.row.id}>
          <span>{value || "-"}</span>
        </div>
      );
    },
  },
];

// Request Partial Shipment columns
// Store Pickup Info columns (iic-oms-frontend 와 동일)
export const LIST_COLUMNS_STORE_PICKUP: GridColDef[] = [
  { field: "no", headerName: "No.", width: 25 },
  {
    field: "image",
    headerName: "Image",
    width: 70,
    renderCell: (params: GridRenderCellParams) =>
      renderCellImage({ value: params.value as string }),
  },
  {
    field: "skuCode",
    headerName: "SKU Code",
    flex: 1,
    minWidth: 150,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "skuCode"),
  },
  {
    field: "productName",
    headerName: "Product Name",
    flex: 2,
    minWidth: 150,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "productName"),
  },
  {
    field: "sapCode",
    headerName: "SAP Code",
    flex: 1,
    minWidth: 120,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "sapCode"),
  },
  {
    field: "sapName",
    headerName: "SAP Name",
    flex: 1,
    minWidth: 150,
    renderCell: (params: GridRenderCellParams) =>
      renderCellSpanningNullCheck(params, "sapName"),
  },
  { field: "quantity", headerName: "Qty", flex: 1, minWidth: 50 },
];

export const LIST_COLUMNS_REQUEST_PARTIAL_SHIPMENT: GridColDef[] = [
  {
    field: "no",
    headerName: "No.",
    width: 25,
    cellClassName: "custom-cell-center",
  },
  {
    field: "sku",
    headerName: "SKU Code",
    minWidth: 120,
    cellClassName: "custom-cell-claim custom-cell-center",
    renderCell: (params: GridRenderCellParams) => {
      return (
        <div className="flex h-full w-full flex-col justify-center overflow-visible whitespace-normal break-words">
          {/* bundle product */}
          {params.row.products.length > 0 && (
            <div
              key={params.value}
              className={`order-t border-gray-30 flex h-full min-h-[40px] items-center px-2 py-4`}
            >
              {params.value || "-"}
            </div>
          )}
          {/* option product */}
          {params.row.components?.map(
            (component: OrderDetailOrderItemResponse) => (
              <div
                key={component.productCode}
                className={`flex h-full min-h-[40px] items-center border-t border-gray-300 px-2 py-4`}
              >
                {component.sku}
              </div>
            ),
          )}
        </div>
      );
    },
  },
  {
    field: "productName",
    headerName: "Product Name",
    flex: 1,
    minWidth: 120,
    cellClassName: "custom-cell-claim",
    renderCell: (params: GridRenderCellParams) => {
      return (
        <div className="flex h-full w-full flex-col justify-center overflow-visible whitespace-normal break-words">
          {/* bundle product */}
          {params.row.products.length > 0 && (
            <div
              key={params.value}
              className={`order-t border-gray-30 flex h-full min-h-[40px] items-center px-2 py-4`}
            >
              {params.value || "-"}
            </div>
          )}
          {/* option product */}
          {params.row.components?.map(
            (component: OrderDetailOrderItemResponse) => (
              <div
                key={component.productCode}
                className={`flex h-full min-h-[40px] items-center border-t border-gray-300 px-2 py-4`}
              >
                {component.productName}
              </div>
            ),
          )}
        </div>
      );
    },
  },
  {
    field: "orderedQuantity",
    minWidth: 120,
    cellClassName: "custom-cell-center",
    renderHeader: () => {
      return (
        <div>
          Qty
          <br />
          <Tooltip title="The quantity ordered by the customer">
            <span className="text-[10px] underline decoration-dotted">
              Ordered
            </span>
          </Tooltip>
        </div>
      );
    },
  },
  {
    field: "shippable",
    minWidth: 120,
    cellClassName: "custom-cell-center",
    renderHeader: () => {
      return (
        <div>
          <br />
          <Tooltip title="The quantity needed to be shipped and available to ship">
            <span className="text-[10px] underline decoration-dotted">
              Shippable
            </span>
          </Tooltip>
        </div>
      );
    },
  },
  {
    field: "toShip",
    minWidth: 150,
    cellClassName: "custom-cell-center",
    renderHeader: () => {
      return (
        <div>
          <br />
          <Tooltip title="The quantity to be shipped by submit this request">
            <span className="text-[10px] underline decoration-dotted">
              To Ship
            </span>
          </Tooltip>
        </div>
      );
    },
  },
];

/**
 * ------------------------------------------------------------
 * Return
 * ------------------------------------------------------------
 */
// Return Detail columns
export const LIST_COLUMNS_RETURN_DETAIL = [
  { field: "no", headerName: "No", width: 50 },
  {
    field: "image",
    headerName: "Image",
    width: 70,
    renderCell: renderCellImage,
  },
  { field: "skuCode", headerName: "SKU Code", flex: 1, minWidth: 50 },
  { field: "productName", headerName: "Product Name", flex: 1, minWidth: 100 },
  {
    field: "sapCode",
    headerName: "SAP Code",
    flex: 1,
    minWidth: 75,
    renderCell: (params: GridRenderCellParams) => {
      const value = params.value.split("^")[0];
      return (
        <div key={params.row.id}>
          <span>{value || "-"}</span>
        </div>
      );
    },
  },
  {
    field: "sapName",
    headerName: "SAP Name",
    flex: 1,
    minWidth: 100,
    renderCell: (params: GridRenderCellParams) => {
      const value = params.value.split("^")[0];
      return (
        <div key={params.row.id}>
          <span>{value || "-"}</span>
        </div>
      );
    },
  },
  {
    field: "quantity",
    headerName: "Qty",
    flex: 1,
    minWidth: 100,
    renderHeader: () => {
      return (
        <div>
          <span className="font-medium">Qty</span>
          <br />
          <span className="text-[10px]">Requested Qty</span>
        </div>
      );
    },
    renderCell: (params: GridRenderCellParams) => {
      const value = params.value.split("^")[0];

      return (
        <div key={params.row.id}>
          <span>{value || "-"}</span>
        </div>
      );
    },
  },
  // 불필요한 컬럼으로 삭제
  // {
  //   field: "cancelQuantity",
  //   headerName: "Canceled Qty",
  //   flex: 1,
  //   minWidth: 100,
  //   renderHeader: () => {
  //     return (
  //       <div>
  //         <br />
  //         <span className="text-[10px]">Canceled Qty</span>
  //       </div>
  //     );
  //   },
  //   renderCell: (params: GridRenderCellParams) => {
  //     const value = params.value.split("^")[0];

  //     return (
  //       <div key={params.row.id}>
  //         <span>{value || "-"}</span>
  //       </div>
  //     );
  //   },
  // },
];

// Product Inspection Result columns
// 등급(A~E) 중 수량이 있는 등급만 칩으로 노출. 0개인 등급은 그리지 않음 → D/E 미사용 브랜드도 짧게 유지
const GRADE_ORDER = ["A", "B", "C", "D", "E"] as const;
// 등급 배지 색상 (슬랙 #iic-oms-maker 그레이딩 UI 논의 시안 기준)
const GRADE_COLORS: Record<string, string> = {
  A: "#1565E0",
  B: "#0F766E",
  C: "#6D28D9",
  D: "#B45309",
  E: "#B91C1C",
};

const renderCellGradeChips = (params: GridRenderCellParams) => {
  // 그레이딩 결과는 반품 Refunded (교환은 Inspected 이후) 상태에서만 노출, 그 외 "-"
  if (params.row.gradeVisible === false) return <>-</>;

  const summaries: Record<string, number> = params.row.gradeSummaries ?? {};
  const quantity = Number(params.row.quantity) || 0;
  const graded = GRADE_ORDER.filter((g) => (summaries[g] ?? 0) > 0);
  const gradedTotal = graded.reduce((sum, g) => sum + (summaries[g] ?? 0), 0);
  const uninspected = summaries.NONE ?? Math.max(quantity - gradedTotal, 0);

  if (graded.length === 0 && uninspected === 0) return <>-</>;

  return (
    <div className="flex h-full items-center gap-[16px]">
      {graded.map((g) => (
        <span key={g} className="inline-flex items-center gap-[6px]">
          <b
            className="inline-flex h-[24px] w-[24px] items-center justify-center rounded-[6px] text-[13px] text-white"
            style={{ backgroundColor: GRADE_COLORS[g] }}
          >
            {g}
          </b>
          <span className="tabular-nums">× {summaries[g]}</span>
        </span>
      ))}
      {uninspected > 0 && (
        <span className="inline-flex items-center gap-[6px]">
          <b className="inline-flex h-[24px] items-center justify-center rounded-[6px] border border-solid border-[#c9ced5] px-[6px] text-[11px] text-[#555e69]">
            NONE
          </b>
          <span className="tabular-nums">× {uninspected}</span>
        </span>
      )}
    </div>
  );
};

export const LIST_COLUMNS_PRODUCT_INSPECTION_RESULT = [
  { field: "productCode", headerName: "SAP Code", flex: 1, minWidth: 50 },
  { field: "productName", headerName: "SAP Name", flex: 1.5, minWidth: 100 },
  { field: "quantity", headerName: "Inspection Qty", flex: 1, minWidth: 75 },
  {
    field: "gradeSummaries",
    headerName: "Grade",
    flex: 3,
    minWidth: 160,
    renderCell: renderCellGradeChips,
  },
];

// Return Cancel Partial columns
export const LIST_COLUMNS_RETURN_CANCEL_PARTIAL = [
  { field: "sapCode", headerName: "SAP Code", flex: 0.5, minWidth: 50 },
  {
    field: "image",
    headerName: "Image",
    flex: 0.5,
    minWidth: 50,
    renderCell: renderCellImage,
  },
  { field: "productName", headerName: "Product Name", flex: 1, minWidth: 100 },
  {
    field: "cancelAvailableQty",
    headerName: "Cancel Available Qty",
    flex: 1,
    minWidth: 100,
  },
];

export const LIST_COLUMNS_CANCEL: GridColDef[] = [
  {
    field: "no",
    headerName: "No",
    flex: 0.25,
    minWidth: 25,
    cellClassName: "custom-cell-claim",
    renderCell: (params) => (
      <div className="ml-4 flex h-full items-center">{params.row.no}</div>
    ),
  },
  {
    field: "skuCode",
    headerName: "SKU Code",
    flex: 1,
    minWidth: 100,
    cellClassName: "custom-cell-claim",
    renderCell: (params) => {
      return (
        <div className="flex h-full flex-col justify-center overflow-visible whitespace-normal break-words">
          {/* bundle product · 단일 제품(하위 products/components 없음) */}
          {(params.row.products.length > 0 ||
            !params.row.components?.length) && (
            <div
              key={params.value}
              className={`order-t border-gray-30 flex h-full min-h-[40px] items-center px-2 py-4`}
            >
              {params.value || "-"}
            </div>
          )}
          {/* option product */}
          {params.row.components?.map(
            (component: OrderDetailOrderItemResponse) => (
              <div
                key={component.productCode}
                className={`flex h-full min-h-[40px] items-center border-t border-gray-300 px-2 py-4`}
              >
                {component.sku || "-"}
              </div>
            ),
          )}
        </div>
      );
    },
  },
  {
    field: "productName",
    headerName: "Product Name",
    flex: 1,
    minWidth: 100,
    cellClassName: "custom-cell-claim",
    renderCell: (params) => {
      return (
        <div className="flex h-full flex-col justify-center overflow-visible whitespace-normal break-words">
          {/* bundle product · 단일 제품(하위 products/components 없음) */}
          {(params.row.products.length > 0 ||
            !params.row.components?.length) && (
            <div
              key={params.value}
              className={`order-t border-gray-30 flex h-full min-h-[40px] items-center px-2 py-4`}
            >
              {params.value || "-"}
            </div>
          )}
          {/* option product */}
          {params.row.components?.map(
            (component: OrderDetailOrderItemResponse) => (
              <div
                key={component.productCode}
                className={`flex h-full min-h-[40px] items-center border-t border-gray-300 px-2 py-4`}
              >
                {component.productName || "-"}
              </div>
            ),
          )}
        </div>
      );
    },
  },
  {
    field: "cancelPrice",
    headerName: "Cancel Price",
    flex: 1,
    minWidth: 100,
    cellClassName: "custom-cell-center",
    valueGetter: (value: unknown, row: GridRowModel) => {
      const quantity = Number(row.cellQuantity ?? 0);
      const unitPrice = Number(row.cancelPrice ?? 0);
      return quantity * unitPrice;
    },
    renderCell: (params) => convertToPrice(params.value, params.row.currency),
    align: "right",
  },
];

export const _LIST_COLUMNS_REGISTER: GridColDef[] = [
  {
    field: "no",
    headerName: "No",
    flex: 0.25,
    minWidth: 25,
    cellClassName: "custom-cell-claim",
    renderCell: (params) => (
      <div className="flex h-full items-center">{params.row.no}</div>
    ),
  },
  {
    field: "skuCode",
    headerName: "SKU Code",
    flex: 1,
    minWidth: 100,
    cellClassName: "custom-cell-claim",
    renderCell: (params) => {
      return (
        <div className="flex h-full flex-col justify-center overflow-visible whitespace-normal break-words">
          {/* bundle product */}
          {params.row.products.length > 0 && (
            <div
              key={params.value}
              className={`order-t border-gray-30 flex h-full min-h-[40px] items-center px-2 py-4`}
            >
              {params.value || "-"}
            </div>
          )}
          {/* option product */}
          {params.row.components?.map((component: OrderItemComponent) => (
            <div
              key={component.productCode}
              className={`flex h-full min-h-[40px] items-center border-t border-gray-300 px-2 py-4`}
            >
              {component.sku || "-"}
            </div>
          ))}
        </div>
      );
    },
  },
  {
    field: "category",
    headerName: "Category",
    flex: 1,
    cellClassName: "custom-cell-claim",
    renderCell: (params) => {
      return (
        <div className="flex h-full flex-col justify-center overflow-visible whitespace-normal break-words">
          {/* bundle product */}
          {params.row.products.length > 0 && (
            <div
              key={params.value}
              className={`order-t border-gray-30 flex h-full min-h-[40px] items-center px-2 py-4`}
            />
          )}
          {/* option product */}
          {params.row.components?.map((component: OrderItemComponent) => (
            <div
              key={component.productCode}
              className={`flex h-full min-h-[40px] items-center border-t border-gray-300 px-2 py-4`}
            >
              <Chip label={component.category} />
            </div>
          ))}
        </div>
      );
    },
  },
  {
    field: "productName",
    headerName: "Product Name",
    flex: 1,
    minWidth: 100,
    cellClassName: "custom-cell-claim",
    renderCell: (params) => {
      return (
        <div className="flex h-full flex-col justify-center overflow-visible whitespace-normal break-words">
          {/* bundle product */}
          {params.row.products.length > 0 && (
            <div
              key={params.value}
              className={`order-t border-gray-30 flex h-full min-h-[40px] items-center px-2 py-4`}
            >
              {params.value || "-"}
            </div>
          )}
          {/* option product */}
          {params.row.components?.map((component: OrderItemComponent) => (
            <div
              key={component.productCode}
              className={`flex h-full min-h-[40px] items-center border-t border-gray-300 px-2 py-4`}
            >
              {component.productName || "-"}
            </div>
          ))}
        </div>
      );
    },
  },
];
