import { ThemeProvider } from "@mui/material/styles";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";

import { DATA_GRID_STYLES_PRODUCT_INSPECTION } from "@/features/integrated-order-detail/modules/styles";

import Title from "@/shared/components/text/Title";
import { MUIDataGridTheme } from "@/shared/styles/theme";
import { convertToPrice } from "@/shared/utils/stringUtils";

// 반품/교환 배송비 납부 경로
export type ShippingFeePaymentRoute =
  | "ADDITIONAL_PAYMENT" // 고객 추가결제 (PG)
  | "DEDUCT_FROM_REFUND" // 환불금에서 차감
  | "BANK_TRANSFER" // 고객 계좌이체
  | "ENCLOSED" // 반품 박스 동봉
  | "NO_CHARGE"; // 판매자 귀책 등 미부과

export interface ClaimShippingFee {
  amount: number;
  currency: string;
  paymentRoute: ShippingFeePaymentRoute;
  method?: string;
  transactionNo?: string;
  paidAt?: string;
  paymentStatus?: "PAID" | "UNPAID";
}

// 반품 상품 환불 정보 (환불 확정 전에는 예정 금액)
export interface ClaimRefund {
  productAmount: number;
  currency: string;
  method?: string;
  transactionNo?: string;
  refundedAt?: string;
  status: "EXPECTED" | "REFUNDED";
}

const ROUTE_LABEL: Record<ShippingFeePaymentRoute, string> = {
  ADDITIONAL_PAYMENT: "Additional Payment",
  DEDUCT_FROM_REFUND: "Deduct from Refund",
  BANK_TRANSFER: "Bank Transfer",
  ENCLOSED: "Enclosed in Package",
  NO_CHARGE: "No Charge",
};

const COLUMNS: GridColDef[] = [
  { field: "item", headerName: "Item", flex: 1, minWidth: 160 },
  { field: "method", headerName: "Method", flex: 1, minWidth: 140 },
  {
    field: "amount",
    headerName: "Amount",
    flex: 1,
    minWidth: 120,
    align: "right",
    headerAlign: "right",
    renderCell: (params: GridRenderCellParams) => (
      <div
        className={`flex h-full items-center justify-end ${
          params.row.isTotal ? "font-bold" : ""
        }`}
      >
        {convertToPrice(Number(params.value), params.row.currency)}
      </div>
    ),
  },
];

interface Props {
  refund?: ClaimRefund;
  shippingFee?: ClaimShippingFee;
  timezone?: string;
  // "Return" | "Exchange"
  claimLabel?: string;
}

// 반품 환불 정보 — Item · Method · Amount 만 노출 (상품 환불액 · 배송비 · 최종 환불액)
export default function ReturnShippingFeeInfo({
  refund,
  shippingFee: fee,
  claimLabel = "Return",
}: Props) {
  if (!refund && !fee) return null;

  const currency = refund?.currency ?? fee?.currency ?? "KRW";
  const isRefunded = refund?.status === "REFUNDED";
  // 환불금 차감인 경우에만 배송비가 환불액에서 빠짐
  const deducted = fee?.paymentRoute === "DEDUCT_FROM_REFUND" ? fee.amount : 0;

  const rows: Record<string, unknown>[] = [];

  if (refund) {
    rows.push({
      id: "product-refund",
      item: "Product Amount",
      method: refund.method || "-",
      amount: refund.productAmount,
      currency,
    });
  }

  if (fee) {
    rows.push({
      id: "shipping-fee",
      item: `${claimLabel} Shipping Fee`,
      // 추가결제는 결제 수단, 그 외는 납부 경로(예: Deduct from Refund)를 표기
      method:
        fee.paymentRoute === "ADDITIONAL_PAYMENT"
          ? fee.method || "-"
          : ROUTE_LABEL[fee.paymentRoute],
      // 차감은 환불액을 줄이므로 음수, 별도 납부는 환불과 무관하므로 양수 그대로
      amount: deducted ? -fee.amount : fee.amount,
      currency,
    });
  }

  if (refund) {
    rows.push({
      id: "total-refund",
      item: isRefunded ? "Total Refund" : "Expected Refund",
      method: "",
      amount: refund.productAmount - deducted,
      currency,
      isTotal: true,
    });
  }

  return (
    <div className="mt-[16px]">
      <Title text="Refund Info" classNames="!text-[14px]" />
      <ThemeProvider theme={MUIDataGridTheme}>
        <DataGrid
          columns={COLUMNS}
          rows={rows}
          disableColumnMenu
          disableRowSelectionOnClick
          disableColumnFilter
          disableColumnSelector
          disableColumnSorting
          hideFooter
          getRowClassName={(p) => (p.row.isTotal ? "font-bold" : "")}
          sx={DATA_GRID_STYLES_PRODUCT_INSPECTION}
        />
      </ThemeProvider>
    </div>
  );
}
