import dayjs from "dayjs";
import * as XLSX from "xlsx";

/**
 * [프로토타입 전용] Order > Export 엑셀 생성
 * - 실제 엑셀은 BE(iic-oms OrderExportService)가 생성 → 프로토타입에서는 목데이터로 같은 컬럼 구성의 xlsx 를 만들어 미리보기 / 다운로드
 * - BE HEADERS 56개 + [신규] "Serial No" (Product Category 다음)
 * - 행 단위: 주문 라인 1행 + 구성품(component) 행. QTY 에 수량이 들어가므로
 *   같은 제품 여러 개 구매 시 Serial No 는 ", " 로 나열 (예: GIE1A2K0910281, GIE1A2K0910282)
 * - Serial No 값 기준 (상세 화면 노출 정책과 동일)
 *   · SHIPMENT / RESHIPMENT : Shipped / Delivered / Lost
 *   · STORE_PICKUP : Completed
 *   · RETURN : Refunded (반품되는 unit 시리얼)
 *   · EXCHANGE : Inspected 이후 (회수 unit 시리얼)
 *   · ORDER / ORDER_CANCEL : 출고 전 주문 단위 행이므로 공란
 *   · IE 가 아닌 제품 · 구성품(변색렌즈, 패키지) : 공란
 * - 비밀번호 암호화는 브라우저에서 불가 → 프로토타입은 암호화 없이 다운로드
 */

export const SERIAL_HEADER = "Serial No";

export const EXPORT_HEADERS = [
  "판매 구분",
  "Brand",
  "Corporation",
  "Channel",
  "Order Type",
  "Receive Method",
  "Tags",
  "Reference No",
  "Carrier Code",
  "Tracking No",
  "Order No",
  "Purchase No",
  "Order Date",
  "Order Time",
  "Status",
  "Claim Type",
  "Claim Reason",
  "SKU Code",
  "Product Name",
  "SAP Code",
  "SAP Name",
  "Product Category",
  "Pre Order",
  "88Code",
  "결제 방식",
  "통화",
  "QTY",
  SERIAL_HEADER,
  "Price",
  "Subtotal",
  "Discount Price",
  "Tax",
  "Total Price",
  "Shipping Fee",
  "Recipient Country",
  "Recipient City",
  "Recipient Address",
  "Recipient Name",
  "Orderer Email",
  "Orderer Phone",
  "Pickup Carrier Code",
  "Pickup Tracking No",
  "Reshipment Tracking No",
  "Collected Date",
  "Collected Time",
  "Canceled Date",
  "Canceled Time",
  "Picking Requested Date",
  "Picking Requested Time",
  "Shipped Date",
  "Shipped Time",
  "Delivered Date",
  "Delivered Time",
  "Pickup Requested Date",
  "Pickup Requested Time",
  "Refunded Date",
  "Refunded Time",
] as const;

export type ExportType =
  | "ALL"
  | "ORDER"
  | "SHIPMENT"
  | "STORE_PICKUP"
  | "ORDER_CANCEL"
  | "RETURN"
  | "EXCHANGE"
  | "RESHIPMENT";

export type ExportRow = Record<(typeof EXPORT_HEADERS)[number], string>;

const IE = "INTELLIGENT EYEWEAR";
const SHIPPED_STATUSES = ["SHIPPED", "DELIVERED", "LOST"];
const SERIAL_VISIBLE: Record<string, string[]> = {
  SHIPMENT: SHIPPED_STATUSES,
  RESHIPMENT: SHIPPED_STATUSES,
  STORE_PICKUP: ["COMPLETED"],
  RETURN: ["REFUNDED"],
  EXCHANGE: ["INSPECTED", "SHIPMENT_REQUESTED", "EXCHANGED"],
};

// 시리얼 확인용 샘플 주문 (일반 출고 · 반품 · 교환 · 재출고 / 매장픽업)
const SAMPLE_ORDER_IDS = [
  "ORD-20250201-028",
  "ORD-20250201-029",
  "ORD-20250201-030",
  "ORD-20250201-031",
];
const CLAIM_ORDER_IDS = ["ORD-20250201-028"];

/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;

type Line = {
  sku: string;
  productName: string;
  productCode: string;
  category?: string;
  quantity: number;
  price?: number;
  upcCode?: string;
  components?: Any[];
  serialNumbers?: string[];
};

const date = (v?: string) => (v ? dayjs(v).format("YYYY-MM-DD") : "");
const time = (v?: string) => (v ? dayjs(v).format("HH:mm:ss") : "");
const emptyRow = () =>
  Object.fromEntries(EXPORT_HEADERS.map((h) => [h, ""])) as ExportRow;

const orderColumns = (order: Any): Partial<ExportRow> => {
  const payment = order.payments?.[0] ?? {};
  const recipient = order.recipient ?? {};
  const address = recipient.address ?? {};
  return {
    Brand: order.brand?.description ?? "",
    Corporation: order.corporation ?? "",
    Channel: order.channelType?.description ?? "",
    "Order Type": order.orderType?.description ?? "",
    "Receive Method":
      typeof order.receiveMethod === "string"
        ? order.receiveMethod
        : (order.receiveMethod?.description ?? ""),
    Tags: Array.isArray(order.tags)
      ? order.tags.join(", ")
      : (order.tags ?? ""),
    "Order No": order.originOrderNo ?? "",
    "Purchase No": order.purchaseNo ?? "",
    "Order Date": date(order.orderedAt),
    "Order Time": time(order.orderedAt),
    "결제 방식": payment.method ?? "",
    통화: payment.currency ?? "",
    Subtotal: String(payment.paidAmount ?? ""),
    "Discount Price": "0",
    Tax: String(payment.taxAmount ?? 0),
    "Recipient Country": address.countryType ?? "",
    "Recipient City": [address.city, address.state].filter(Boolean).join(", "),
    "Recipient Address": [address.postalCode, address.line1, address.line2]
      .filter(Boolean)
      .join(" "),
    "Recipient Name": recipient.fullName ?? "",
    "Orderer Email": order.orderer?.email ?? "",
    "Orderer Phone": order.orderer?.phone ?? "",
    "Collected Date": date(order.orderedAt),
    "Collected Time": time(order.orderedAt),
  };
};

/** 주문 라인 1행 + 구성품 행 (BE 와 동일하게 구성품도 행으로 펼침) */
const lineRows = (
  base: Partial<ExportRow>,
  line: Line,
  showSerial: boolean,
): ExportRow[] => {
  const isIe = line.category?.toUpperCase() === IE;
  const serial =
    showSerial && isIe
      ? (line.serialNumbers ?? []).slice(0, line.quantity).join(", ")
      : "";
  const price = Number(line.price ?? 0);
  const main: ExportRow = {
    ...emptyRow(),
    ...base,
    "SKU Code": line.sku,
    "Product Name": line.productName,
    "SAP Code": line.productCode,
    "SAP Name": line.productName,
    "Product Category": line.category ?? "SUNGLASS",
    [SERIAL_HEADER]: serial,
    "Pre Order": "X",
    "88Code": line.upcCode ?? "",
    QTY: String(line.quantity),
    Price: String(price),
    "Total Price": String(price * line.quantity),
  };
  const components = (line.components ?? []).map((c: Any) => ({
    ...main,
    "SAP Code": c.productCode ?? "",
    "SAP Name": c.productName ?? "",
    "Product Category": c.category ?? "",
    [SERIAL_HEADER]: "",
    QTY: String(Number(c.quantity ?? 1) * line.quantity),
    Price: String(c.price ?? 0),
    "Total Price": String(
      Number(c.price ?? 0) * Number(c.quantity ?? 1) * line.quantity,
    ),
  }));
  return [main, ...components];
};

const loadMock = async () => {
  const { getMockResponse } = await import("@/shared/apis/mockData");
  return (path: string) => getMockResponse(`/v1/api${path}`, "GET") as Any;
};

export const buildExportRows = async (
  exportType: ExportType,
): Promise<ExportRow[]> => {
  const get = await loadMock();
  const rows: ExportRow[] = [];
  const want = (t: ExportType) => exportType === "ALL" || exportType === t;

  SAMPLE_ORDER_IDS.forEach((orderId) => {
    const order = get(`/orders/${orderId}`);
    const base = orderColumns(order);
    const itemOf = (orderItemId: string) =>
      order.items?.find((i: Any) => i.orderItemId === orderItemId);

    // ORDER : 주문 라인 기준 → 시리얼 공란 (시리얼은 출고 행에만 노출)
    if (want("ORDER")) {
      order.items?.forEach((item: Any) =>
        rows.push(
          ...lineRows(
            {
              ...base,
              "판매 구분": "ORDER",
              Status: order.status?.name ?? "",
            },
            { ...item, quantity: item.orderedQuantity },
            false,
          ),
        ),
      );
    }

    // SHIPMENT : Shipment 라인 기준
    if (want("SHIPMENT")) {
      order.shipments?.forEach((shipment: Any) =>
        shipment.items?.forEach((si: Any) => {
          const item = itemOf(si.orderItemId) ?? {};
          rows.push(
            ...lineRows(
              {
                ...base,
                "판매 구분": "SHIPMENT",
                "Reference No": shipment.shipmentNo ?? "",
                "Carrier Code": shipment.delivery?.carrierCode ?? "",
                "Tracking No": shipment.delivery?.trackingNo ?? "",
                Status: shipment.status?.name ?? "",
                "Picking Requested Date": date(order.orderedAt),
                "Picking Requested Time": time(order.orderedAt),
                "Shipped Date": date(shipment.shippedAt),
                "Shipped Time": time(shipment.shippedAt),
              },
              {
                ...item,
                ...si,
                quantity: si.shipmentQuantity - (si.canceledQuantity ?? 0),
                price: item.price,
                upcCode: item.upcCode,
              },
              SERIAL_VISIBLE.SHIPMENT.includes(shipment.status?.name),
            ),
          );
        }),
      );
    }

    // STORE_PICKUP : 픽업 라인 기준
    if (want("STORE_PICKUP")) {
      order.storePickups?.forEach((pickup: Any) =>
        pickup.items?.forEach((pi: Any) => {
          const item = itemOf(pi.orderItemId) ?? {};
          rows.push(
            ...lineRows(
              {
                ...base,
                "판매 구분": "STORE_PICKUP",
                "Reference No": pickup.id ?? "",
                Status: pickup.status?.name ?? "",
              },
              {
                ...item,
                ...pi,
                price: item.price,
                upcCode: item.upcCode,
                components: item.components,
              },
              SERIAL_VISIBLE.STORE_PICKUP.includes(pickup.status?.name),
            ),
          );
        }),
      );
    }

    if (!CLAIM_ORDER_IDS.includes(orderId)) return;

    // RETURN : 반품 라인 기준 (반품되는 unit 시리얼)
    if (want("RETURN")) {
      (get(`/returns/orders/${orderId}`) as Any[]).forEach((ret) =>
        ret.items?.forEach((ri: Any) =>
          rows.push(
            ...lineRows(
              {
                ...base,
                "판매 구분": "RETURN",
                "Reference No": ret.returnNo ?? "",
                Status: ret.status?.name ?? "",
                "Claim Type": "RETURN",
                "Claim Reason": ret.claimReason ?? "",
                "Pickup Carrier Code": ret.delivery?.carrierCode ?? "",
                "Pickup Tracking No": ret.delivery?.trackingNo ?? "",
              },
              ri,
              SERIAL_VISIBLE.RETURN.includes(ret.status?.name),
            ),
          ),
        ),
      );
    }

    // EXCHANGE : 교환 회수 라인 기준 (회수 unit 시리얼)
    if (want("EXCHANGE")) {
      (get(`/exchanges/orders/${orderId}`) as Any[]).forEach((exc) =>
        exc.items?.forEach((ei: Any) =>
          rows.push(
            ...lineRows(
              {
                ...base,
                "판매 구분": "EXCHANGE",
                "Reference No": exc.exchangeNo ?? "",
                Status: exc.status?.name ?? "",
                "Claim Type": "EXCHANGE",
                "Claim Reason": exc.claimReason ?? "",
                "Pickup Carrier Code": exc.pickupDelivery?.carrierCode ?? "",
                "Pickup Tracking No": exc.pickupDelivery?.trackingNo ?? "",
              },
              ei,
              SERIAL_VISIBLE.EXCHANGE.includes(exc.status?.name),
            ),
          ),
        ),
      );
    }

    // RESHIPMENT : 재출고 라인 기준 (새 unit 시리얼)
    if (want("RESHIPMENT")) {
      (get(`/reshipments/orders/${orderId}`) as Any[]).forEach((rs) =>
        rs.items?.forEach((ri: Any) =>
          rows.push(
            ...lineRows(
              {
                ...base,
                "판매 구분": "RESHIPMENT",
                "Reference No": rs.reshipmentNo ?? "",
                Status: rs.status?.name ?? "",
                "Claim Type": "RESHIPMENT",
                "Claim Reason": rs.claimReason ?? "",
                "Reshipment Tracking No": rs.delivery?.trackingNo ?? "",
              },
              ri,
              SERIAL_VISIBLE.RESHIPMENT.includes(rs.status?.name),
            ),
          ),
        ),
      );
    }
  });

  return rows;
};

/** 프로토타입 엑셀 다운로드 (암호화 없음) */
export const downloadExportExcel = (rows: ExportRow[]) => {
  const sheet = XLSX.utils.json_to_sheet(rows, {
    header: [...EXPORT_HEADERS],
  });
  sheet["!cols"] = EXPORT_HEADERS.map((h) => ({
    wch: h === SERIAL_HEADER ? 36 : 20,
  }));
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, "Orders");
  XLSX.writeFile(
    book,
    `IIC_OMS_Order List_${dayjs().format("YYYYMMDD")}.xlsx`,
  );
};
