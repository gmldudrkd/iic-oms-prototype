import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useMemo } from "react";

import EditRecipientInfo from "@/features/integrated-order-detail/components/EditRecipientInfo";
import OrderInfoWrapper from "@/features/integrated-order-detail/components/OrderInfoWrapper";
import { transformOrderDetailData } from "@/features/integrated-order-detail/models/transforms";
import { getRecipientPhone } from "@/features/integrated-order-detail/modules/utils";

import {
  DetailGrid,
  DetailGridSingle,
} from "@/shared/components/table/tableStyle";
import { Cell } from "@/shared/components/table/tableStyle";
import {
  OrderDetailResponse,
  OrderDetailResponseCorporationEnum,
  OrderSearchRequestOrderStatusesEnum,
} from "@/shared/generated/oms/types/Order";
import { queryKeys } from "@/shared/queryKeys";
import { useTimezoneStore } from "@/shared/stores/useTimezoneStore";
import { formatAddress } from "@/shared/utils/stringUtils";

const {
  PENDING,
  COLLECTED,
  PARTLY_CONFIRMED,
  PARTIAL_SHIPMENT_REQUESTED,
  SHIPMENT_REQUESTED,
} = OrderSearchRequestOrderStatusesEnum;

export default function RecipientInfo() {
  const { orderId } = useParams<{ orderId: string }>();
  const queryClient = useQueryClient();
  const data = queryClient.getQueryData<OrderDetailResponse>(
    queryKeys.orderDetail(orderId),
  );
  const isGiftType = data?.orderType.name === "GIFT";
  // 매장픽업 주문은 Delivery Address 대신 픽업 매장 노출 (iic-oms-frontend 와 동일)
  const receiveMethod = data?.receiveMethod as unknown as
    | string
    | { name?: string }
    | undefined;
  const isStorePickup =
    (typeof receiveMethod === "string"
      ? receiveMethod.toUpperCase().replace(" ", "_")
      : receiveMethod?.name) === "STORE_PICKUP";
  const storeName = data?.storePickups?.[0]?.pickupStore?.storeName ?? "-";

  const { timezone } = useTimezoneStore();
  const transformedData = useMemo(
    () => transformOrderDetailData({ data, timezone }),
    [data, timezone],
  );
  const { recipientInfo } = transformedData || {};
  const deliveryAddress = formatAddress(
    recipientInfo.deliveryAddress.postcode,
    recipientInfo.deliveryAddress.countryRegion,
    recipientInfo.deliveryAddress.stateProvince,
    recipientInfo.deliveryAddress.city,
    recipientInfo.deliveryAddress.address1,
    recipientInfo.deliveryAddress.address2,
  );

  const buttonConditions = useMemo(() => {
    const status = data?.status.name;

    // KR 법인(전 브랜드)은 KR Maersk가 피킹 전 주소 수정 API를 제공하므로
    // Shipment Requested 상태까지 수정 허용 (CJ 송장 출력 오류 등 주소지 이슈 대응)
    const isKrShipmentRequested =
      data?.corporation === OrderDetailResponseCorporationEnum.KR &&
      (status === PARTIAL_SHIPMENT_REQUESTED || status === SHIPMENT_REQUESTED);

    const isEditableStatus =
      status === PENDING ||
      status === COLLECTED ||
      status === PARTLY_CONFIRMED ||
      isKrShipmentRequested;

    if (!isEditableStatus) {
      return { isEditRecipientInfo: false };
    }

    if (status === PENDING) {
      // gift 타입이면 address 필요, 일반이면 OK
      return {
        isEditRecipientInfo:
          !isGiftType || (isGiftType && deliveryAddress !== "-"),
      };
    }

    // Collected / PartlyConfirmed / (KR) Shipment Requested는 무조건 OK
    return { isEditRecipientInfo: true };
  }, [data?.status.name, data?.corporation, isGiftType, deliveryAddress]);

  return (
    <OrderInfoWrapper title="Recipient Info">
      <DetailGrid>
        <div>
          <h3>Recipient Name</h3>
          <Cell>{recipientInfo.recipientName}</Cell>
        </div>
        <div>
          <h3>Recipient Phone</h3>
          <Cell>
            {getRecipientPhone(
              recipientInfo.phoneCountryNo,
              recipientInfo.recipientPhone ?? "",
            )}
          </Cell>
        </div>
      </DetailGrid>
      <DetailGridSingle>
        {isStorePickup && (
          <div>
            <h3>Store</h3>
            <Cell>{storeName}</Cell>
          </div>
        )}
        {!isStorePickup && (
          <div>
            <h3>Delivery Address</h3>
            <Cell>
              {deliveryAddress}
              {data &&
                buttonConditions.isEditRecipientInfo &&
                data.status.name.toUpperCase() !== "COLLECTED" && (
                  <EditRecipientInfo />
                )}
            </Cell>
          </div>
        )}
      </DetailGridSingle>
    </OrderInfoWrapper>
  );
}
