# 주문·반품·교환·재출고 상세 — INTELLIGENT EYEWEAR 시리얼 정보 노출

## 배경
INTELLIGENT EYEWEAR(IE) 제품은 출고 시 제품별·수량별로 시리얼이 채번된다. CS/운영이 주문 상세에서 출고된 시리얼을 바로 확인할 수 있어야 한다.

## 노출 위치
Order info 탭 > **Shipment Info** > 각 Shipment 블록 안, 제품 그리드 바로 아래 · Shipping Status 위에 `Serial No` 섹션.

- 시리얼은 Shipment 상태에 종속되므로 Ordered Product Info(주문 단위)가 아닌 Shipment 단위로 노출
- 수량별 채번이라 기존 제품 그리드에 컬럼으로 넣으면 한 셀에 여러 값이 쌓이므로 별도 표로 분리 (**A안 확정**)

## 노출 조건
| 조건 | 노출 |
|---|---|
| Shipment 내 category = `INTELLIGENT EYEWEAR` 제품 없음 | 섹션 미노출 |
| Shipment 상태 Shipped / Delivered / Lost | 시리얼 + 복사 버튼 노출 |
| Shipment 상태 Picking Requested / Picked / Packed / Picking Rejected | IE 제품이 있으면 제품·수량 행을 미리 노출, Serial No 칸 `Available after Shipped` |
| Shipment 상태 Canceled | 섹션 미노출 |

- 번들 구성품(products / components)도 category 가 IE 이면 동일하게 노출
- 수량 = Requested − Canceled 만큼 Unit 행 생성 (`1 / 2`, `2 / 2`)

## 표 구성
SKU Code | Product Name | Unit | Serial No(복사)
- SKU Code · Product Name 은 Unit 행에 걸쳐 병합
- 같은 SKU 가 한 출고에 여러 라인으로 나가도(예: 변색렌즈 포함 / 미포함 IE 01) **SKU 기준으로 합쳐서** 1/N ~ N/N 연번 노출

## 주문 상세 — Store Pickup 주문
- Receive Method = Store Pickup 이면 Shipment Info 대신 **Store Pickup Info** 섹션 노출 (픽업 건별 블록)
- 화면 구조는 iic-oms-frontend `StorePickupInfo` 와 동일: 상품 그리드(No / Image / SKU Code / Product Name / SAP Code / SAP Name / Qty) → Shipping Status → Recipient Name / No
- Recipient Info 는 Delivery Address 대신 `Store`(픽업 매장명) 노출
- 위치: Store Pickup 블록 안, 상품 그리드 아래 · Shipping Status 위
- 기준: **Completed(고객 픽업 완료)일 때만 시리얼 조회 가능**
  - Completed: 시리얼 노출
  - Pickup Requested / Shipped / Prepared: 제품·수량 행만 + `Available after Completed`
  - Canceled: 미노출
- API(가정): `storePickups[].items` 에 `category`, `serialNumbers: string[]` 추가

## 반품 상세
- 위치: Return info 탭 > 각 Return 블록 안, 반품 상품 그리드 아래 · Product Inspection Result 위
- 반품 item 의 category = `INTELLIGENT EYEWEAR` 인 경우만, 반품 수량만큼 Unit 행 생성
- 반품 상태가 **Refunded** 일 때 시리얼 노출
  - Refunded 전(Pending ~ Received): 제품·수량 틀만 노출 + `Available after Refunded`
  - Canceled: 섹션 미노출
- 부분 반품(출고 2개 중 1개 반품)이면 **반품되는 unit 의 시리얼**만 노출
  - 반품 unit 시리얼은 WMS 가 리스트로 보내 확정 시 결정 → OMS 에서 별도 지정 불필요

## 교환 상세
교환은 회수(입고) + 교환 출고 2단계라 시리얼 표도 2곳에 노출
- ① 회수: Exchange 블록 안, 교환 상품 그리드 아래 · Product Inspection Result 위
  - Inspected / Shipment Requested / Exchanged: 시리얼 노출 (회수되는 unit 시리얼만)
  - Pending ~ Received: 제품·수량 행만 + `Available after Inspected`
  - Canceled: 미노출
- ② 교환 출고: Exchange 블록 하단 Shipment #… 박스 안, Status 위 — 일반 출고와 동일 (Shipped / Delivered / Lost 노출)

## 재출고 상세
- 위치: Reshipment 블록 안, 재출고 상품 그리드 아래 · Registered By 위
- 기준: 재출고 Shipment 상태 — 일반 출고와 동일 (Shipped / Delivered / Lost 노출, 그 전 `Available after Shipped`, Canceled 미노출)
- 재출고는 새 unit 출고라 원주문과 다른 시리얼

## API (가정 — BE 확인 필요)
- `OrderDetailShipmentItemResponse`(및 products / components)에 `category`, `serialNumbers: string[]` 추가
- Shipped 이전에는 `serialNumbers` 빈 배열 또는 미존재
- `ReturnDetailOrderItemResponse` 에 `category`, `serialNumbers: string[]`(반품 unit 시리얼) 추가

## 프로토타입 확인
- 상세 화면 우측 하단 **Prototype · 상태 변경** 패널에서 탭별 상태(Shipment / Store Pickup / Return / Exchange · 교환 출고 / Reshipment)를 바꾸면 시리얼 노출이 즉시 바뀜 (Reset · 새로고침 시 원복, 프로토타입 모드 전용)
- `/order/order-list/detail/ord-20250201-029` — Store Pickup Completed(IE x2 → 시리얼 2개). 패널로 Pickup Requested / Shipped / Prepared / Completed / Canceled 전환. 매장픽업 주문은 Return / Exchange / Reshipment 탭 비어 있음(주문만)
- `/order/order-list/detail/ord-20250201-031` — Store Pickup Prepared(IE x2 → `Available after Completed`)
- `/order/order-list/detail/ord-20250201-030` — Store Pickup Pickup Requested(IE x2 → `Available after Completed`)
- `/order/order-list/detail/ord-20250201-028` — 한 주문에서 출고·반품·교환·재출고 모두 확인
  - 제품 구성(Lens 태그): IE 01 x3(변색 없음) / IE 01 x1 + 변색렌즈(동일 SKU 별도 라인, 렌즈는 패키지처럼 └ 하위 구성품) / IE 02 x1 / 선글라스 x1
  - Order info 출고 3건: SHIP-028-1 IE 01 x2(0281·0282) / SHIP-028-2 같은 SKU IE 01 렌즈 미포함 x1(0284) + 렌즈 포함 x1(0283) 함께 출고 → 시리얼 표 1개 SKU 로 합쳐 1/2·2/2(렌즈는 시리얼 대상 아님) / SHIP-028-3 IE 02 x1 + 선글라스 x1(0920114)
  - Return info: RTN-028 Refunded(0282 노출) / RTN-028-2 Received(대기 문구)
  - Exchange info: EXC-028-1 Exchanged(회수 0283 + 교환 출고 Shipped 새 시리얼) / EXC-028-2 Received(회수 IE 02 0920114 대기 문구, 교환 출고 없음)
  - Reshipment info: RS-028-1 Shipped(새 시리얼) / RS-028-2 Picking Requested(대기 문구)
- `/order/order-list/detail/ord-20250201-023` — Delivered(IE x1 → 시리얼 1개)

## 결정 사항 (2026-11-26)
- Delivered / Lost 도 Shipped 이후 상태로 보고 시리얼 노출
- 노출 시점 전이라도 IE 제품이 있으면 행을 미리 노출 (`Available after …`)
- 레이아웃: A안(그리드 아래 별도 Serial No 표) 확정
- 반품 unit 시리얼은 리스트로 받아 확정 시 결정 → 별도 지정 불필요
- 교환 회수 시리얼은 Inspected 기준 노출
- 매장픽업 시리얼은 Completed 에서만 조회 가능
