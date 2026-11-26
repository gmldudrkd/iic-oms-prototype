import { useQuery } from "@tanstack/react-query";

import { getOrderDetail } from "@/features/integrated-order-detail/models/apis";

import { queryKeys } from "@/shared/queryKeys";

const isPrototype = process.env.NEXT_PUBLIC_PROTOTYPE_MODE === "true";

export const useGetOrderDetail = (orderId: string) => {
  return useQuery({
    queryKey: queryKeys.orderDetail(orderId),
    // 프로토타입: 상태 변경 패널로 바꾼 값이 탭 이동 시 refetch 로 덮어써지지 않도록 캐시 유지 (Reset 시 invalidate)
    ...(isPrototype && { staleTime: Infinity }),
    queryFn: () => getOrderDetail(orderId),
  });
};
