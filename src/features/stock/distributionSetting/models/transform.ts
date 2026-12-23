import { EnumResponse } from "@/shared/generated/oms/types/common";
import {
  ChannelDistributeRate,
  ChannelStockSettingResponse,
  OnlineStockSettingResponse,
} from "@/shared/generated/oms/types/Stock";

export const transformOnlineStockSettings = (
  data: OnlineStockSettingResponse[] | undefined,
) => {
  if (!data) {
    return [];
  }

  return data.map((item) => ({
    id: item.id,
    channelType: item.channelType,
    distributionRate: item.distributionRate,
    distributionPriority: item.distributionPriority,
  }));
};

/**
 * corpChannels(법인 채널 목록)가 있으면 값 설정 여부와 관계없이 모든 채널을 노출한다.
 * 값이 없는 채널은 0% 로 채운다.
 */
export const transformChannelStockSetting = (
  data: ChannelStockSettingResponse[],
  corpChannels?: EnumResponse[],
) => {
  return data.map((item) => {
    const rates: ChannelDistributeRate[] =
      corpChannels && corpChannels.length > 0
        ? corpChannels.map((channel) => ({
            channelType: channel,
            distributedRate:
              item.channelDistributeRates.find(
                (r) => r.channelType.name === channel.name,
              )?.distributedRate ?? 0,
          }))
        : item.channelDistributeRates;

    return {
      id: item.sku,
      skuCode: item.sku,
      sapCode: item.productCode,
      name: item.productName,
      rateType: item.rateType,
      channelName: rates.map((rate) => rate.channelType.description),
      distributionRate: rates.map((rate) => rate.distributedRate),
    };
  });
};
