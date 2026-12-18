export const CHANNEL_DEFAULT_RATE = "Channel Default Rate";
export const PRODUCT_RATE = "Product Rate";

export const SEARCH_KEY_TYPE = [
  { label: "SKU Code", value: "skus" },
  { label: "SAP Code", value: "productCodes" },
  { label: "SAP Name", value: "productName" },
];

export const RATE_TYPE = [
  { label: "Channel Default Rate", value: "channelDefaultRate" },
  { label: "Product Rate", value: "productRate" },
];

// 재고를 사용하지 않는 채널: 분배비율 0% 고정, 수정 불가
export const NON_STOCK_CHANNELS = ["GM_OFFLINE_KR"];
export const isNonStockChannel = (channelType?: string) =>
  !!channelType && NON_STOCK_CHANNELS.includes(channelType.toUpperCase());
export const NON_STOCK_CHANNEL_HELPER_TEXT =
  "Stock settings are not available for this channel.";
