/**
 * Prototype Mode - Mock Data
 * 디자인 프로토타입 확인용 mock 데이터
 */

const now = new Date().toISOString();
const yesterday = new Date(Date.now() - 86400000).toISOString();
const twoDaysAgo = new Date(Date.now() - 172800000).toISOString();
const threeDaysAgo = new Date(Date.now() - 259200000).toISOString();

// --- Order List Mock ---
const mockOrderList = {
  data: [
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-001",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "john.doe@example.com",
      ordererName: "John Doe",
      ordererPhone: "+1-555-0101",
      originOrderNo: "NF-2025020101",
      purchaseNo: "PUR-001",
      recipientName: "John Doe",
      recipientPhone: "+1-555-0101",
      shipments: [
        {
          shipmentId: "SHP-001",
          shipmentNo: "SHIP-20250201-001",
          status: { name: "SHIPPED", description: "Shipped" },
          trackingNo: "1Z999AA10123456784",
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    {
      brand: { name: "ATIISSU", description: "ATS" },
      channelType: {
        name: "ATS_Official_KR",
        description: "ATS_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-002",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "jane.smith@example.com",
      ordererName: "Jane Smith",
      ordererPhone: "+1-555-0102",
      originOrderNo: "AT-2025020102",
      recipientName: "Jane Smith",
      recipientPhone: "+1-555-0102",
      shipments: [
        {
          shipmentId: "SHP-002",
          shipmentNo: "SHIP-20250201-002",
          status: {
            name: "PICKING_REQUESTED",
            description: "Picking Requested",
          },
        },
      ],
      status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_KR",
        description: "GM_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-003",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: twoDaysAgo,
      ordererEmail: "alex.kim@example.com",
      ordererName: "Alex Kim",
      ordererPhone: "+1-555-0103",
      originOrderNo: "GM-2025020103",
      recipientName: "Alex Kim",
      recipientPhone: "+1-555-0103",
      shipments: [
        {
          shipmentId: "SHP-003",
          shipmentNo: "SHIP-20250201-003",
          status: { name: "PICKUP_REQUESTED", description: "Pickup Requested" },
        },
      ],
      status: { name: "PENDING", description: "Pending" },
    },
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-004",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "Pre-Order",
      receiveMethod: "Store Pickup",
      orderedAt: twoDaysAgo,
      ordererEmail: "sarah.lee@example.com",
      ordererName: "Sarah Lee",
      ordererPhone: "+1-555-0104",
      originOrderNo: "NF-2025020104",
      recipientName: "Sarah Lee",
      recipientPhone: "+1-555-0104",
      shipments: [
        {
          shipmentId: "SHP-004",
          shipmentNo: "SHIP-20250201-004",
          status: { name: "COMPLETED", description: "Completed" },
          trackingNo: "1Z999AA10123456785",
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_KAKAO_KR",
        description: "GM_KAKAO_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-005",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: threeDaysAgo,
      ordererEmail: "mike.park@example.com",
      ordererName: "Mike Park",
      ordererPhone: "+1-555-0105",
      originOrderNo: "GM-2025020105",
      recipientName: "Mike Park",
      recipientPhone: "+1-555-0105",
      shipments: [
        {
          shipmentId: "SHP-005",
          shipmentNo: "SHIP-20250201-005",
          status: { name: "PACKED", description: "Packed" },
        },
      ],
      status: { name: "COLLECTED", description: "Collected" },
    },
    {
      brand: { name: "ATIISSU", description: "ATS" },
      channelType: {
        name: "ATS_Official_KR",
        description: "ATS_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-006",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: threeDaysAgo,
      ordererEmail: "emily.chen@example.com",
      ordererName: "Emily Chen",
      ordererPhone: "+1-555-0106",
      originOrderNo: "AT-2025020106",
      recipientName: "Emily Chen",
      recipientPhone: "+1-555-0106",
      shipments: [
        {
          shipmentId: "SHP-006",
          shipmentNo: "SHIP-20250201-006",
          status: { name: "PREPARED", description: "Prepared" },
        },
      ],
      status: { name: "PENDING", description: "Pending" },
    },
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-007",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Store Pickup",
      orderedAt: now,
      ordererEmail: "david.wang@example.com",
      ordererName: "David Wang",
      ordererPhone: "+1-555-0107",
      originOrderNo: "NF-2025020107",
      recipientName: "David Wang",
      recipientPhone: "+1-555-0107",
      shipments: [
        {
          shipmentId: "SHP-007",
          shipmentNo: "SHIP-20250201-007",
          status: { name: "PICKED", description: "Picked" },
        },
      ],
      status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_US",
        description: "GM_Official_US",
      },
      corporation: "US",
      orderId: "ORD-20250201-008",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: now,
      ordererEmail: "lisa.jung@example.com",
      ordererName: "Lisa Jung",
      ordererPhone: "+1-555-0108",
      originOrderNo: "GM-2025020108",
      recipientName: "Lisa Jung",
      recipientPhone: "+1-555-0108",
      shipments: [
        {
          shipmentId: "SHP-008",
          shipmentNo: "SHIP-20250201-008",
          status: { name: "SHIPPED", description: "Shipped" },
          trackingNo: "1Z999AA10123456786",
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_INT",
        description: "GM_Official_INT",
      },
      corporation: "KR",
      orderId: "ORD-20250201-009",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "sophia.lee@example.com",
      ordererName: "Sophia Lee",
      ordererPhone: "+1-555-0109",
      originOrderNo: "GM-2025020109",
      purchaseNo: "PUR-009",
      recipientName: "Sophia Lee",
      recipientPhone: "+1-555-0109",
      shipments: [
        {
          shipmentId: "SHP-009",
          shipmentNo: "SHIP-20250201-009",
          status: { name: "SHIPPED", description: "Shipped" },
          trackingNo: "1Z999AA10123456709",
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_INT",
        description: "GM_Official_INT",
      },
      corporation: "KR",
      orderId: "ORD-20250201-010",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "daniel.cho@example.com",
      ordererName: "Daniel Cho",
      ordererPhone: "+1-555-0110",
      originOrderNo: "GM-2025020110",
      purchaseNo: "PUR-010",
      recipientName: "Daniel Cho",
      recipientPhone: "+1-555-0110",
      shipments: [
        {
          shipmentId: "SHP-010",
          shipmentNo: "SHIP-20250201-010",
          status: { name: "SHIPPED", description: "Shipped" },
          trackingNo: "1Z999AA10123456710",
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_AU",
        description: "GM_Official_AU",
      },
      corporation: "AU",
      orderId: "ORD-20250201-011",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "olivia.brown@example.com",
      ordererName: "Olivia Brown",
      ordererPhone: "+61-555-0111",
      originOrderNo: "GM-2025020111",
      recipientName: "Olivia Brown",
      recipientPhone: "+61-555-0111",
      shipments: [
        {
          shipmentId: "SHP-011",
          shipmentNo: "SHIP-20250201-011",
          status: { name: "PICKED", description: "Picked" },
        },
      ],
      status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_AU",
        description: "GM_Official_AU",
      },
      corporation: "AU",
      orderId: "ORD-20250201-012",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "william.jones@example.com",
      ordererName: "William Jones",
      ordererPhone: "+61-555-0112",
      originOrderNo: "GM-2025020112",
      recipientName: "William Jones",
      recipientPhone: "+61-555-0112",
      shipments: [
        {
          shipmentId: "SHP-012-1",
          shipmentNo: "SHIP-20250201-001",
          status: {
            name: "PICKING_REQUESTED",
            description: "Picking Requested",
          },
        },
        {
          shipmentId: "SHP-012-2",
          shipmentNo: "SHIP-20250201-002",
          status: { name: "PICKED", description: "Picked" },
        },
      ],
      status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_AU",
        description: "GM_Official_AU",
      },
      corporation: "AU",
      orderId: "ORD-20250201-013",
      orderType: { name: "NORMAL", description: "Normal" },
      receiveMethod: "Delivery",
      orderedAt: twoDaysAgo,
      ordererEmail: "emma.wilson@example.com",
      ordererName: "Emma Wilson",
      ordererPhone: "+61-555-0113",
      originOrderNo: "GM-2025020113",
      recipientName: "Emma Wilson",
      recipientPhone: "+61-555-0113",
      shipments: [
        {
          shipmentId: "SHP-013",
          shipmentNo: "SHIP-20250201-013",
          status: { name: "DELIVERED", description: "Delivered" },
          trackingNo: "1Z999AA10123456713",
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-014",
      orderType: { name: "NORMAL", description: "Normal" },
      // 프로모션(GWP/PACKAGE 증정)이 적용된 주문 → Tags 컬럼에 Promotion 노출
      tags: "Promotion",
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "sora.kim@example.com",
      ordererName: "Sora Kim",
      ordererPhone: "+82-10-5555-0114",
      originOrderNo: "NF-2025020114",
      purchaseNo: "PUR-014",
      recipientName: "Sora Kim",
      recipientPhone: "+82-10-5555-0114",
      shipments: [
        {
          shipmentId: "SHP-014",
          shipmentNo: "SHIP-20250201-014",
          status: {
            name: "PICKING_REQUESTED",
            description: "Picking Requested",
          },
          trackingNo: "600123456014",
        },
      ],
      status: {
        name: "SHIPMENT_REQUESTED",
        description: "Shipment Requested",
      },
    },
    // RX(처방전) 주문 - OMS 에서 시리얼(AC Card) 출력 불가
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_AU",
        description: "GM_Official_AU",
      },
      corporation: "AU",
      orderId: "ORD-20250201-015",
      orderType: { name: "RX", description: "Rx" },
      tags: "",
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "noah.taylor@example.com",
      ordererName: "Noah Taylor",
      ordererPhone: "+61-555-0115",
      originOrderNo: "GM-2025020115",
      recipientName: "Noah Taylor",
      recipientPhone: "+61-555-0115",
      shipments: [
        {
          shipmentId: "SHP-015",
          shipmentNo: "SHIP-20250201-015",
          status: { name: "PICKED", description: "Picked" },
        },
      ],
      status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
    },
    // RX Type + Pre-Order 태그 주문 - Shipment 이 출력 가능 상태여도 RX 로 차단
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_AU",
        description: "GM_Official_AU",
      },
      corporation: "AU",
      orderId: "ORD-20250201-016",
      orderType: { name: "RX", description: "Rx" },
      tags: "Pre-Order",
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "ava.martin@example.com",
      ordererName: "Ava Martin",
      ordererPhone: "+61-555-0116",
      originOrderNo: "GM-2025020116",
      recipientName: "Ava Martin",
      recipientPhone: "+61-555-0116",
      shipments: [
        {
          shipmentId: "SHP-016-1",
          shipmentNo: "SHIP-20250201-016-1",
          status: { name: "PACKED", description: "Packed" },
        },
        {
          shipmentId: "SHP-016-2",
          shipmentNo: "SHIP-20250201-016-2",
          status: { name: "SHIPPED", description: "Shipped" },
          trackingNo: "1Z999AA10123456716",
        },
      ],
      status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
    },
    // RX 주문 - 출력 불가 상태(Picking Requested)만 보유
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_AU",
        description: "GM_Official_AU",
      },
      corporation: "AU",
      orderId: "ORD-20250201-017",
      orderType: { name: "RX", description: "Rx" },
      tags: "",
      receiveMethod: "Delivery",
      orderedAt: twoDaysAgo,
      ordererEmail: "lucas.white@example.com",
      ordererName: "Lucas White",
      ordererPhone: "+61-555-0117",
      originOrderNo: "GM-2025020117",
      recipientName: "Lucas White",
      recipientPhone: "+61-555-0117",
      shipments: [
        {
          shipmentId: "SHP-017",
          shipmentNo: "SHIP-20250201-017",
          status: {
            name: "PICKING_REQUESTED",
            description: "Picking Requested",
          },
        },
      ],
      status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
    },
    // 배송비를 계좌이체(DIRECT_DEPOSIT)로 환불한 반품 주문
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-018",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Delivery",
      orderedAt: threeDaysAgo,
      ordererEmail: "jiwoo.park@example.com",
      ordererName: "Jiwoo Park",
      ordererPhone: "+82-10-5555-0118",
      originOrderNo: "NF-2025020118",
      purchaseNo: "PUR-018",
      recipientName: "Jiwoo Park",
      recipientPhone: "+82-10-5555-0118",
      shipments: [
        {
          shipmentId: "SHP-018",
          shipmentNo: "SHIP-20250201-018",
          status: { name: "DELIVERED", description: "Delivered" },
          trackingNo: "600123456018",
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    // TB KR 외부 채널(Naver) 부분 확정 주문 — Request Shipment 비활성화 확인용
    {
      brand: { name: "TAMBURINS", description: "TAM" },
      channelType: {
        name: "TAM_NAVER_KR",
        description: "TAM_NAVER_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-019",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "seoyeon.kim@example.com",
      ordererName: "Seoyeon Kim",
      ordererPhone: "+82-10-5555-0119",
      originOrderNo: "TB-2025020119",
      purchaseNo: "PUR-019",
      recipientName: "Seoyeon Kim",
      recipientPhone: "+82-10-5555-0119",
      shipments: [],
      status: { name: "PARTLY_CONFIRMED", description: "Partly Confirmed" },
    },
    // TB KR Official 부분 확정 주문 — Request Shipment 활성화 비교용
    {
      brand: { name: "TAMBURINS", description: "TAM" },
      channelType: {
        name: "TAM_Official_KR",
        description: "TAM_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-020",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "minjun.lee@example.com",
      ordererName: "Minjun Lee",
      ordererPhone: "+82-10-5555-0120",
      originOrderNo: "TB-2025020120",
      purchaseNo: "PUR-020",
      recipientName: "Minjun Lee",
      recipientPhone: "+82-10-5555-0120",
      shipments: [],
      status: { name: "PARTLY_CONFIRMED", description: "Partly Confirmed" },
    },
    // GM KR IE 변색렌즈 주문 — Lens 태그 (WMS 출고 요청 시 OrderType=LENS)
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_KR",
        description: "GM_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-021",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "Lens",
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "jiwoo.park@example.com",
      ordererName: "Jiwoo Park",
      ordererPhone: "+82-10-5555-0121",
      originOrderNo: "GM-2025020121",
      purchaseNo: "PUR-021",
      recipientName: "Jiwoo Park",
      recipientPhone: "+82-10-5555-0121",
      shipments: [
        {
          shipmentId: "SHP-021",
          shipmentNo: "SHIP-20250201-021",
          status: { name: "PICKED", description: "Picked" },
        },
      ],
      status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
    },
    // GM US IE 프리오더 + 변색렌즈 주문 — 복수 태그 (WMS 출고 요청 시 shipmentType=N_B2C_LENS)
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_US",
        description: "GM_Official_US",
      },
      corporation: "US",
      orderId: "ORD-20250201-022",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "Pre-Order, Lens",
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "liam.walker@example.com",
      ordererName: "Liam Walker",
      ordererPhone: "+1-555-0122",
      originOrderNo: "GM-2025020122",
      purchaseNo: "PUR-022",
      recipientName: "Liam Walker",
      recipientPhone: "+1-555-0122",
      shipments: [],
      status: { name: "COLLECTED", description: "Collected" },
    },
    // GM US INTELLIGENT EYEWEAR 포함 주문 — Register Claim 시 전용 반품 사유 노출
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_US",
        description: "GM_Official_US",
      },
      corporation: "US",
      orderId: "ORD-20250201-023",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Delivery",
      orderedAt: threeDaysAgo,
      ordererEmail: "olivia.bennett@example.com",
      ordererName: "Olivia Bennett",
      ordererPhone: "+1-555-0123",
      originOrderNo: "GM-2025020123",
      purchaseNo: "PUR-023",
      recipientName: "Olivia Bennett",
      recipientPhone: "+1-555-0123",
      shipments: [
        {
          shipmentId: "SHP-023",
          shipmentNo: "SHIP-20250201-023",
          status: { name: "DELIVERED", description: "Delivered" },
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    // GM US INTELLIGENT EYEWEAR 시리얼 노출 확인용 — 변색렌즈 포함(Lens 태그), 출고 3건 + 반품·교환·재출고
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_US",
        description: "GM_Official_US",
      },
      corporation: "US",
      orderId: "ORD-20250201-028",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "Lens",
      receiveMethod: "Delivery",
      orderedAt: threeDaysAgo,
      ordererEmail: "olivia.bennett@example.com",
      ordererName: "Olivia Bennett",
      ordererPhone: "+1-555-0123",
      originOrderNo: "GM-2025020128",
      purchaseNo: "PUR-028",
      recipientName: "Olivia Bennett",
      recipientPhone: "+1-555-0123",
      shipments: [
        {
          shipmentId: "SHP-028-1",
          shipmentNo: "SHIP-20250201-028-1",
          status: { name: "DELIVERED", description: "Delivered" },
        },
        {
          shipmentId: "SHP-028-2",
          shipmentNo: "SHIP-20250201-028-2",
          status: { name: "DELIVERED", description: "Delivered" },
        },
        {
          shipmentId: "SHP-028-3",
          shipmentNo: "SHIP-20250201-028-3",
          status: { name: "DELIVERED", description: "Delivered" },
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    // GM US INTELLIGENT EYEWEAR 그레이딩 표시 확인용 — 반품 3건 · 교환 3건
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: {
        name: "GM_Official_US",
        description: "GM_Official_US",
      },
      corporation: "US",
      orderId: "ORD-20250201-032",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Delivery",
      orderedAt: threeDaysAgo,
      ordererEmail: "olivia.bennett@example.com",
      ordererName: "Olivia Bennett",
      ordererPhone: "+1-555-0123",
      originOrderNo: "GM-2025020132",
      purchaseNo: "PUR-032",
      recipientName: "Olivia Bennett",
      recipientPhone: "+1-555-0123",
      shipments: [
        {
          shipmentId: "SHP-032-1",
          shipmentNo: "SHIP-20250201-032-1",
          status: { name: "DELIVERED", description: "Delivered" },
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    // GM KR INTELLIGENT EYEWEAR Store Pickup — Completed, 시리얼 노출
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: { name: "GM_Official_KR", description: "GM_Official_KR" },
      corporation: "KR",
      orderId: "ORD-20250201-029",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Store Pickup",
      orderedAt: threeDaysAgo,
      ordererEmail: "olivia.bennett@example.com",
      ordererName: "Olivia Bennett",
      ordererPhone: "+82-10-5555-0123",
      originOrderNo: "GM-2025020029",
      purchaseNo: "PUR-029",
      recipientName: "Olivia Bennett",
      recipientPhone: "+82-10-5555-0123",
      shipments: [],
      status: { name: "COMPLETED", description: "Completed" },
    },
    // GM KR INTELLIGENT EYEWEAR Store Pickup — Pickup Requested, 시리얼 대기
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: { name: "GM_Official_KR", description: "GM_Official_KR" },
      corporation: "KR",
      orderId: "ORD-20250201-030",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Store Pickup",
      orderedAt: threeDaysAgo,
      ordererEmail: "olivia.bennett@example.com",
      ordererName: "Olivia Bennett",
      ordererPhone: "+82-10-5555-0123",
      originOrderNo: "GM-2025020030",
      purchaseNo: "PUR-030",
      recipientName: "Olivia Bennett",
      recipientPhone: "+82-10-5555-0123",
      shipments: [],
      status: { name: "COLLECTED", description: "Collected" },
    },
    // GM KR INTELLIGENT EYEWEAR Store Pickup — Prepared, 시리얼 대기 (Completed 전)
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      channelType: { name: "GM_Official_KR", description: "GM_Official_KR" },
      corporation: "KR",
      orderId: "ORD-20250201-031",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Store Pickup",
      orderedAt: threeDaysAgo,
      ordererEmail: "olivia.bennett@example.com",
      ordererName: "Olivia Bennett",
      ordererPhone: "+82-10-5555-0123",
      originOrderNo: "GM-2025020031",
      purchaseNo: "PUR-031",
      recipientName: "Olivia Bennett",
      recipientPhone: "+82-10-5555-0123",
      shipments: [],
      status: { name: "COLLECTED", description: "Collected" },
    },
    // 프로모션(GWP) 적용 + Pending 주문 — Cancel Order 시 GWP 선택 불가 · 자동 취소 확인용
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-024",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "Promotion",
      receiveMethod: "Delivery",
      orderedAt: yesterday,
      ordererEmail: "sora.kim@example.com",
      ordererName: "Sora Kim",
      ordererPhone: "+82-10-5555-0124",
      originOrderNo: "NF-2025020124",
      purchaseNo: "PUR-024",
      recipientName: "Sora Kim",
      recipientPhone: "+82-10-5555-0124",
      shipments: [],
      status: { name: "PENDING", description: "Pending" },
    },
    // 반품 배송비를 고객이 추가결제한 주문 — 반품 확정(Refunded)
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-025",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Delivery",
      orderedAt: threeDaysAgo,
      ordererEmail: "minji.han@example.com",
      ordererName: "Minji Han",
      ordererPhone: "+82-10-5555-0125",
      originOrderNo: "NF-2025020125",
      purchaseNo: "PUR-025",
      recipientName: "Minji Han",
      recipientPhone: "+82-10-5555-0125",
      shipments: [
        {
          shipmentId: "SHP-025",
          shipmentNo: "SHIP-20250201-025",
          status: { name: "DELIVERED", description: "Delivered" },
          trackingNo: "600123456025",
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    // 반품 배송비를 고객이 추가결제한 주문 — 반품 확정 전(Pickup Requested)
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-026",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Delivery",
      orderedAt: threeDaysAgo,
      ordererEmail: "doyun.lee@example.com",
      ordererName: "Doyun Lee",
      ordererPhone: "+82-10-5555-0126",
      originOrderNo: "NF-2025020126",
      purchaseNo: "PUR-026",
      recipientName: "Doyun Lee",
      recipientPhone: "+82-10-5555-0126",
      shipments: [
        {
          shipmentId: "SHP-026",
          shipmentNo: "SHIP-20250201-026",
          status: { name: "DELIVERED", description: "Delivered" },
          trackingNo: "600123456026",
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
    // 반품 배송비를 환불금에서 차감한 주문 — 반품 확정(Refunded)
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      orderId: "ORD-20250201-027",
      orderType: { name: "NORMAL", description: "Normal" },
      tags: "",
      receiveMethod: "Delivery",
      orderedAt: threeDaysAgo,
      ordererEmail: "seoyeon.choi@example.com",
      ordererName: "Seoyeon Choi",
      ordererPhone: "+82-10-5555-0127",
      originOrderNo: "NF-2025020127",
      purchaseNo: "PUR-027",
      recipientName: "Seoyeon Choi",
      recipientPhone: "+82-10-5555-0127",
      shipments: [
        {
          shipmentId: "SHP-027",
          shipmentNo: "SHIP-20250201-027",
          status: { name: "DELIVERED", description: "Delivered" },
          trackingNo: "600123456027",
        },
      ],
      status: { name: "COMPLETED", description: "Completed" },
    },
  ],
  isFirst: true,
  isLast: true,
  pageNumber: 0,
  pageSize: 25,
  totalCount: 27,
  totalPages: 1,
};

// --- Return List Mock (PageResponseReturnResponse) ---
const mockReturnList = {
  data: [
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "NUFLAAT_OFFICIAL",
        description: "Nuflaat Official",
      },
      corporation: "US",
      claimId: "CLM-RTN-001",
      orderId: "ORD-20250201-001",
      returnId: "RTN-001",
      returnNo: "RTN-NO-20250201-001",
      originOrderNo: "NF-2025020101",
      purchaseNo: "PUR-001",
      createdAt: yesterday,
      ordererEmail: "john.doe@example.com",
      ordererName: "John Doe",
      ordererPhone: "+1-555-0101",
      recipientName: "John Doe",
      recipientPhone: "+1-555-0101",
      reason: "Size does not fit",
      pickupTrackingNo: "1Z999AA10123456790",
      status: { name: "PENDING", description: "Pending" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "ATIISSU_OFFICIAL",
        description: "Atiissu Official",
      },
      corporation: "US",
      claimId: "CLM-RTN-002",
      orderId: "ORD-20250201-002",
      returnId: "RTN-002",
      returnNo: "RTN-NO-20250201-002",
      originOrderNo: "AT-2025020102",
      createdAt: twoDaysAgo,
      ordererEmail: "jane.smith@example.com",
      ordererName: "Jane Smith",
      ordererPhone: "+1-555-0102",
      recipientName: "Jane Smith",
      recipientPhone: "+1-555-0102",
      reason: "Product defect",
      pickupTrackingNo: "1Z999AA10123456791",
      status: { name: "PICKUP_REQUESTED", description: "Pickup Requested" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "GENTLE_MONSTER_OFFICIAL_US",
        description: "GM Official US",
      },
      corporation: "US",
      claimId: "CLM-RTN-003",
      orderId: "ORD-20250201-004",
      returnId: "RTN-003",
      returnNo: "RTN-NO-20250201-003",
      originOrderNo: "NF-2025020104",
      createdAt: twoDaysAgo,
      ordererEmail: "sarah.lee@example.com",
      ordererName: "Sarah Lee",
      ordererPhone: "+1-555-0104",
      recipientName: "Sarah Lee",
      recipientPhone: "+1-555-0104",
      reason: "Changed my mind",
      status: { name: "PICKUP_ONGOING", description: "Pickup Ongoing" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "GENTLE_MONSTER_OFFICIAL_CA",
        description: "GM Official CA",
      },
      corporation: "CA",
      claimId: "CLM-RTN-004",
      orderId: "ORD-20250201-008",
      returnId: "RTN-004",
      returnNo: "RTN-NO-20250201-004",
      originOrderNo: "GM-2025020108",
      createdAt: threeDaysAgo,
      ordererEmail: "lisa.jung@example.com",
      ordererName: "Lisa Jung",
      ordererPhone: "+1-555-0108",
      recipientName: "Lisa Jung",
      recipientPhone: "+1-555-0108",
      reason: "Received wrong item",
      pickupTrackingNo: "1Z999AA10123456792",
      status: { name: "RECEIVED", description: "Received" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "GENTLE_MONSTER_OFFICIAL_CA",
        description: "GM Official CA",
      },
      corporation: "CA",
      claimId: "CLM-RTN-005",
      orderId: "ORD-20250201-005",
      returnId: "RTN-005",
      returnNo: "RTN-NO-20250201-005",
      originOrderNo: "GM-2025020105",
      createdAt: threeDaysAgo,
      ordererEmail: "mike.park@example.com",
      ordererName: "Mike Park",
      ordererPhone: "+1-555-0105",
      recipientName: "Mike Park",
      recipientPhone: "+1-555-0105",
      reason: "Color mismatch",
      pickupTrackingNo: "1Z999AA10123456793",
      status: { name: "REFUNDED", description: "Refunded" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "ATIISSU_OFFICIAL",
        description: "Atiissu Official",
      },
      corporation: "US",
      claimId: "CLM-RTN-006",
      orderId: "ORD-20250201-006",
      returnId: "RTN-006",
      returnNo: "RTN-NO-20250201-006",
      originOrderNo: "AT-2025020106",
      createdAt: threeDaysAgo,
      ordererEmail: "emily.chen@example.com",
      ordererName: "Emily Chen",
      ordererPhone: "+1-555-0106",
      recipientName: "Emily Chen",
      recipientPhone: "+1-555-0106",
      reason: "Customer cancelled",
      status: { name: "CANCELED", description: "Canceled" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "NUFLAAT_OFFICIAL",
        description: "Nuflaat Official",
      },
      corporation: "US",
      claimId: "CLM-RTN-007",
      orderId: "ORD-20250201-007",
      returnId: "RTN-007",
      returnNo: "RTN-NO-20250201-007",
      originOrderNo: "NF-2025020107",
      createdAt: threeDaysAgo,
      ordererEmail: "david.wang@example.com",
      ordererName: "David Wang",
      ordererPhone: "+1-555-0107",
      recipientName: "David Wang",
      recipientPhone: "+1-555-0107",
      reason: "Wrong item received",
      status: { name: "REFUNDED", description: "Refunded" },
    },
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      claimId: "CLM-RTN-025",
      orderId: "ORD-20250201-025",
      returnId: "RTN-025",
      returnNo: "RTN-NO-20250201-025",
      originOrderNo: "NF-2025020125",
      purchaseNo: "PUR-025",
      createdAt: twoDaysAgo,
      ordererEmail: "minji.han@example.com",
      ordererName: "Minji Han",
      ordererPhone: "+82-10-5555-0125",
      recipientName: "Minji Han",
      recipientPhone: "+82-10-5555-0125",
      reason: "Changed my mind",
      pickupTrackingNo: "600123456025",
      status: { name: "REFUNDED", description: "Refunded" },
    },
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      claimId: "CLM-RTN-026",
      orderId: "ORD-20250201-026",
      returnId: "RTN-026",
      returnNo: "RTN-NO-20250201-026",
      originOrderNo: "NF-2025020126",
      purchaseNo: "PUR-026",
      createdAt: yesterday,
      ordererEmail: "doyun.lee@example.com",
      ordererName: "Doyun Lee",
      ordererPhone: "+82-10-5555-0126",
      recipientName: "Doyun Lee",
      recipientPhone: "+82-10-5555-0126",
      reason: "Changed my mind",
      pickupTrackingNo: "600123456026",
      status: { name: "PICKUP_REQUESTED", description: "Pickup Requested" },
    },
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      channelType: {
        name: "NUF_Official_KR",
        description: "NUF_Official_KR",
      },
      corporation: "KR",
      claimId: "CLM-RTN-027",
      orderId: "ORD-20250201-027",
      returnId: "RTN-027",
      returnNo: "RTN-NO-20250201-027",
      originOrderNo: "NF-2025020127",
      purchaseNo: "PUR-027",
      createdAt: twoDaysAgo,
      ordererEmail: "seoyeon.choi@example.com",
      ordererName: "Seoyeon Choi",
      ordererPhone: "+82-10-5555-0127",
      recipientName: "Seoyeon Choi",
      recipientPhone: "+82-10-5555-0127",
      reason: "Changed my mind",
      pickupTrackingNo: "600123456027",
      status: { name: "REFUNDED", description: "Refunded" },
    },
  ],
  isFirst: true,
  isLast: true,
  pageNumber: 0,
  pageSize: 25,
  totalCount: 10,
  totalPages: 1,
};

// --- Exchange List Mock (PageResponseExchangeResponse) ---
const mockExchangeList = {
  data: [
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "NUFLAAT_OFFICIAL",
        description: "Nuflaat Official",
      },
      corporation: "US",
      claimId: "CLM-EXC-001",
      orderId: "ORD-20250201-001",
      exchangeId: "EXC-001",
      exchangeNo: "EXC-NO-20250201-001",
      exchangeShipmentNos: [],
      originOrderNo: "NF-2025020101",
      purchaseNo: "PUR-001",
      createdAt: yesterday,
      ordererEmail: "john.doe@example.com",
      ordererName: "John Doe",
      ordererPhone: "+1-555-0101",
      recipientName: "John Doe",
      recipientPhone: "+1-555-0101",
      pickupTrackingNo: "794644790132",
      status: { name: "PENDING", description: "Pending" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "GENTLE_MONSTER_OFFICIAL_US",
        description: "GM Official US",
      },
      corporation: "US",
      claimId: "CLM-EXC-002",
      orderId: "ORD-20250201-003",
      exchangeId: "EXC-002",
      exchangeNo: "EXC-NO-20250201-002",
      exchangeShipmentNos: ["ESHIP-001"],
      originOrderNo: "GM-2025020103",
      createdAt: twoDaysAgo,
      ordererEmail: "alex.kim@example.com",
      ordererName: "Alex Kim",
      ordererPhone: "+1-555-0103",
      recipientName: "Alex Kim",
      recipientPhone: "+1-555-0103",
      pickupTrackingNo: "794644790133",
      status: { name: "PICKUP_REQUESTED", description: "Pickup Requested" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "ATIISSU_OFFICIAL",
        description: "Atiissu Official",
      },
      corporation: "US",
      claimId: "CLM-EXC-003",
      orderId: "ORD-20250201-007",
      exchangeId: "EXC-003",
      exchangeNo: "EXC-NO-20250201-003",
      exchangeShipmentNos: [],
      originOrderNo: "NF-2025020107",
      createdAt: twoDaysAgo,
      ordererEmail: "david.wang@example.com",
      ordererName: "David Wang",
      ordererPhone: "+1-555-0107",
      recipientName: "David Wang",
      recipientPhone: "+1-555-0107",
      status: { name: "RECEIVED", description: "Received" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "NUFLAAT_OFFICIAL",
        description: "Nuflaat Official",
      },
      corporation: "US",
      claimId: "CLM-EXC-004",
      orderId: "ORD-20250201-004",
      exchangeId: "EXC-004",
      exchangeNo: "EXC-NO-20250201-004",
      exchangeShipmentNos: ["ESHIP-002"],
      originOrderNo: "NF-2025020104",
      createdAt: threeDaysAgo,
      ordererEmail: "sarah.lee@example.com",
      ordererName: "Sarah Lee",
      ordererPhone: "+1-555-0104",
      recipientName: "Sarah Lee",
      recipientPhone: "+1-555-0104",
      pickupTrackingNo: "794644790134",
      status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
    },
    {
      brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
      channelType: {
        name: "GENTLE_MONSTER_OFFICIAL_CA",
        description: "GM Official CA",
      },
      corporation: "CA",
      claimId: "CLM-EXC-005",
      orderId: "ORD-20250201-005",
      exchangeId: "EXC-005",
      exchangeNo: "EXC-NO-20250201-005",
      exchangeShipmentNos: ["ESHIP-003"],
      originOrderNo: "GM-2025020105",
      createdAt: threeDaysAgo,
      ordererEmail: "mike.park@example.com",
      ordererName: "Mike Park",
      ordererPhone: "+1-555-0105",
      recipientName: "Mike Park",
      recipientPhone: "+1-555-0105",
      pickupTrackingNo: "794644790135",
      status: { name: "EXCHANGED", description: "Exchanged" },
    },
  ],
  isFirst: true,
  isLast: true,
  pageNumber: 0,
  pageSize: 25,
  totalCount: 5,
  totalPages: 1,
};

// --- Dashboard Summary Mock ---
const mockDashboardSummary = {
  orderSummaries: {
    awaitingCounts: [
      { count: 3, status: { name: "PENDING", description: "Pending" } },
      { count: 2, status: { name: "COLLECTED", description: "Collected" } },
    ],
    awaitingTotalCount: 5,
    inProgressCounts: [
      {
        count: 4,
        status: {
          name: "SHIPMENT_REQUESTED",
          description: "Shipment Requested",
        },
      },
      {
        count: 1,
        status: { name: "PARTLY_CONFIRMED", description: "Partly Confirmed" },
      },
    ],
    inProgressTotalCount: 5,
    finalizedCounts: [
      { count: 12, status: { name: "COMPLETED", description: "Completed" } },
      { count: 2, status: { name: "CANCELED", description: "Canceled" } },
    ],
    finalizedTotalCount: 14,
  },
  shipmentSummaries: {
    awaitingCounts: [
      {
        count: 3,
        status: { name: "PICKING_REQUESTED", description: "Picking Requested" },
      },
    ],
    awaitingTotalCount: 3,
    inProgressCounts: [
      { count: 2, status: { name: "PICKED", description: "Picked" } },
      { count: 1, status: { name: "PACKED", description: "Packed" } },
      { count: 5, status: { name: "SHIPPED", description: "Shipped" } },
    ],
    inProgressTotalCount: 8,
    finalizedCounts: [
      { count: 10, status: { name: "DELIVERED", description: "Delivered" } },
    ],
    finalizedTotalCount: 10,
  },
  returnSummaries: {
    awaitingCounts: [
      { count: 1, status: { name: "REQUESTED", description: "Requested" } },
    ],
    awaitingTotalCount: 1,
    inProgressCounts: [
      { count: 1, status: { name: "IN_PROGRESS", description: "In Progress" } },
    ],
    inProgressTotalCount: 1,
    finalizedCounts: [
      { count: 3, status: { name: "COMPLETED", description: "Completed" } },
    ],
    finalizedTotalCount: 3,
  },
  exchangeSummaries: {
    awaitingCounts: [
      { count: 1, status: { name: "REQUESTED", description: "Requested" } },
    ],
    awaitingTotalCount: 1,
    inProgressCounts: [],
    inProgressTotalCount: 0,
    finalizedCounts: [
      { count: 2, status: { name: "COMPLETED", description: "Completed" } },
    ],
    finalizedTotalCount: 2,
  },
  storePickupSummaries: {
    inProgressCounts: [
      { count: 3, status: { name: "READY", description: "Ready" } },
      { count: 1, status: { name: "NOTIFIED", description: "Notified" } },
    ],
    inProgressTotalCount: 4,
    finalizedCounts: [
      { count: 5, status: { name: "PICKED_UP", description: "Picked Up" } },
    ],
    finalizedTotalCount: 5,
  },
  reshipmentSummaries: {
    inProgressCounts: [
      {
        count: 2,
        status: {
          name: "SHIPMENT_REQUESTED",
          description: "Shipment Requested",
        },
      },
      { count: 1, status: { name: "SHIPPED", description: "Shipped" } },
    ],
    inProgressTotalCount: 3,
    finalizedCounts: [
      { count: 4, status: { name: "DELIVERED", description: "Delivered" } },
    ],
    finalizedTotalCount: 4,
  },
};

// --- Channel List Mock ---
const mockChannelList = [
  {
    brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
    channelId: 1,
    channelName: "Gentle Monster Official US",
    channelType: "OWN",
    corporation: "US",
    createdAt: "2024-01-01T00:00:00Z",
    isActive: true,
    sapChannelCode: "E-1001",
    sapChannelName: "GM US Official",
    updatedAt: yesterday,
  },
  {
    brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
    channelId: 2,
    channelName: "Gentle Monster Official CA",
    channelType: "OWN",
    corporation: "CA",
    createdAt: "2024-01-01T00:00:00Z",
    isActive: true,
    sapChannelCode: "E-1002",
    sapChannelName: "GM CA Official",
    updatedAt: yesterday,
  },
  {
    brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
    channelId: 3,
    channelName: "Nuflaat Official",
    channelType: "OWN",
    corporation: "US",
    createdAt: "2024-02-01T00:00:00Z",
    isActive: true,
    sapChannelCode: "E-1003",
    sapChannelName: "Nuflaat Official",
    updatedAt: twoDaysAgo,
  },
  {
    brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
    channelId: 4,
    channelName: "Atiissu Official",
    channelType: "OWN",
    corporation: "US",
    createdAt: "2024-03-01T00:00:00Z",
    isActive: true,
    sapChannelCode: "E-1004",
    sapChannelName: "Atiissu Official",
    updatedAt: threeDaysAgo,
  },
  {
    brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
    channelId: 5,
    channelName: "Atiissu Test",
    channelType: "EXTERNAL",
    corporation: "US",
    createdAt: "2024-04-01T00:00:00Z",
    isActive: false,
    sapChannelCode: "E-1005",
    sapChannelName: "Atiissu Test",
    updatedAt: threeDaysAgo,
  },
];

// --- Stock Dashboard Mock ---
const mockStockDashboard = {
  data: [
    {
      productType: { name: "SINGLE", description: "Single" },
      products: [
        {
          channelStocks: [
            {
              availableQuantity: 45,
              channel: {
                name: "NUFLAAT_OFFICIAL",
                description: "Nuflaat Official",
              },
              channelSendStatus: "ON",
              distributedQuantity: 50,
              preorderQuantity: 0,
              rate: 50,
              shippedQuantity: 5,
              usedQuantity: 5,
            },
            {
              availableQuantity: 30,
              channel: {
                name: "GENTLE_MONSTER_OFFICIAL_US",
                description: "GM Official US",
              },
              channelSendStatus: "ON",
              distributedQuantity: 35,
              preorderQuantity: 0,
              rate: 30,
              shippedQuantity: 5,
              usedQuantity: 5,
            },
          ],
          onlineMovementQuantity: 0,
          onlineQuantity: 100,
          productCode: "SAP-GM-001",
          productName: "Jennie - Kuku 01",
          safetyQuantity: 5,
          sku: "GM-KUK-001-BLK",
          undistributedQuantity: 15,
          unitQuantity: 1,
          upcCode: "8809123456001",
        },
      ],
      sku: "GM-KUK-001-BLK",
      skuName: "Jennie - Kuku 01 Black",
    },
    {
      productType: { name: "SINGLE", description: "Single" },
      products: [
        {
          channelStocks: [
            {
              availableQuantity: 20,
              channel: {
                name: "NUFLAAT_OFFICIAL",
                description: "Nuflaat Official",
              },
              channelSendStatus: "ON",
              distributedQuantity: 25,
              preorderQuantity: 0,
              rate: 50,
              shippedQuantity: 5,
              usedQuantity: 5,
            },
          ],
          onlineMovementQuantity: 0,
          onlineQuantity: 60,
          productCode: "SAP-GM-002",
          productName: "Jennie - Kuku 02",
          safetyQuantity: 3,
          sku: "GM-KUK-002-WHT",
          undistributedQuantity: 10,
          unitQuantity: 1,
          upcCode: "8809123456002",
        },
      ],
      sku: "GM-KUK-002-WHT",
      skuName: "Jennie - Kuku 02 White",
    },
    {
      productType: { name: "SINGLE", description: "Single" },
      products: [
        {
          channelStocks: [
            {
              availableQuantity: 80,
              channel: {
                name: "ATIISSU_OFFICIAL",
                description: "Atiissu Official",
              },
              channelSendStatus: "ON",
              distributedQuantity: 90,
              preorderQuantity: 10,
              rate: 60,
              shippedQuantity: 10,
              usedQuantity: 10,
            },
          ],
          onlineMovementQuantity: 5,
          onlineQuantity: 150,
          productCode: "SAP-AT-001",
          productName: "Lip Mousse - Rose",
          safetyQuantity: 10,
          sku: "AT-LPM-001-RSE",
          undistributedQuantity: 50,
          unitQuantity: 1,
          upcCode: "8809123456003",
        },
      ],
      sku: "AT-LPM-001-RSE",
      skuName: "Lip Mousse Rose",
    },
    {
      productType: { name: "BUNDLE", description: "Bundle" },
      products: [
        {
          channelStocks: [
            {
              availableQuantity: 10,
              channel: {
                name: "NUFLAAT_OFFICIAL",
                description: "Nuflaat Official",
              },
              channelSendStatus: "ON",
              distributedQuantity: 15,
              preorderQuantity: 0,
              rate: 100,
              shippedQuantity: 5,
              usedQuantity: 5,
            },
          ],
          onlineMovementQuantity: 0,
          onlineQuantity: 20,
          productCode: "SAP-NF-BDL-001",
          productName: "Nuflaat Starter Set",
          safetyQuantity: 2,
          sku: "NF-BDL-001",
          undistributedQuantity: 5,
          unitQuantity: 3,
          upcCode: "8809123456004",
        },
      ],
      sku: "NF-BDL-001",
      skuName: "Nuflaat Starter Bundle Set",
    },
  ],
  isFirst: true,
  isLast: true,
  pageNumber: 0,
  pageSize: 25,
  totalCount: 4,
  totalPages: 1,
};

// --- Channel Stock Dashboard Mock (GM KR) ---
// 채널: GM_Official_INT(20%) / GM_Official_KR(80%), 전 품목 0 수량 → OUT_OF_STOCK, Channel Send ON
const KR_STOCK_PRODUCTS = (
  [
    ["S11000000", "11000000", "SMART ALIO-01", "8809639024362"],
    ["S11000001", "11000001", "SMART ALIO-01", "8809639021828"],
    ["S11000002", "11000002", "SMART ALIO-C1", "8809639021835"],
    ["S11000003", "11000003", "DAY-01 OPT", "8809639023860"],
    ["S11000004", "11000004", "DAY-B4 OPT", "8809639023877"],
    ["S11000005", "11000005", "GATTA-01", "8809639021927"],
    ["S11000006", "11000006", "HAVANA-01", "8809639022009"],
    ["S11000007", "11000007", "HAVANA-B4", "8809639022016"],
  ] as const
).map(([sku, sap, name, upc]) => ({
  productType: { name: "SINGLE", description: "Single" },
  sku,
  skuName: name,
  products: [
    {
      sku,
      productCode: sap,
      productName: name,
      upcCode: upc,
      unitQuantity: 1,
      onlineQuantity: 0,
      onlineMovementQuantity: 0,
      safetyQuantity: 0,
      undistributedQuantity: 0,
      channelStocks: [
        {
          channel: { name: "GM_OFFICIAL_INT", description: "GM_Official_INT" },
          rate: 20,
          distributedQuantity: 0,
          preorderQuantity: 0,
          usedQuantity: 0,
          shippedQuantity: 0,
          availableQuantity: 0,
          channelSendStatus: "ON",
        },
        {
          channel: { name: "GM_OFFICIAL_KR", description: "GM_Official_KR" },
          rate: 80,
          distributedQuantity: 0,
          preorderQuantity: 0,
          usedQuantity: 0,
          shippedQuantity: 0,
          availableQuantity: 0,
          channelSendStatus: "ON",
        },
      ],
    },
  ],
}));

// Available Qty가 음수(oversold)인 케이스 1건 - 빨간색 표기 및 "0 전송" 동작 확인용
const KR_STOCK_PRODUCT_NEGATIVE = {
  productType: { name: "SINGLE", description: "Single" },
  sku: "S11000008",
  skuName: "VEIN-01 OPT",
  products: [
    {
      sku: "S11000008",
      productCode: "11000008",
      productName: "VEIN-01 OPT",
      upcCode: "8809639022023",
      unitQuantity: 1,
      onlineQuantity: 0,
      onlineMovementQuantity: 0,
      safetyQuantity: 0,
      undistributedQuantity: 0,
      channelStocks: [
        {
          channel: { name: "GM_OFFICIAL_INT", description: "GM_Official_INT" },
          rate: 20,
          distributedQuantity: 3,
          preorderQuantity: 0,
          usedQuantity: 5,
          shippedQuantity: 0,
          availableQuantity: -2,
          channelSendStatus: "ON",
        },
        {
          channel: { name: "GM_OFFICIAL_KR", description: "GM_Official_KR" },
          rate: 80,
          distributedQuantity: 5,
          preorderQuantity: 0,
          usedQuantity: 15,
          shippedQuantity: 0,
          availableQuantity: -10,
          channelSendStatus: "ON",
        },
      ],
    },
  ],
};

const mockStockDashboardKR = {
  data: [...KR_STOCK_PRODUCTS, KR_STOCK_PRODUCT_NEGATIVE],
  isFirst: true,
  isLast: false,
  pageNumber: 0,
  pageSize: 100,
  totalCount: 4958,
  totalPages: 50,
};

// --- Distribution Setting Mock ---
const mockDistributionSetting = [
  {
    channelType: {
      name: "TAMBURINS_OFFICIAL_KR",
      description: "TB Official KR",
    },
    distributionPriority: 1,
    distributionRate: 60,
    id: 1,
  },
  {
    channelType: { name: "TAMBURINS_NAVER_KR", description: "TB Naver KR" },
    distributionPriority: 2,
    distributionRate: 40,
    id: 2,
  },
  // 재고 미사용 채널 (신규 추가) — Product Rate 제품에는 비율값이 없음
  {
    channelType: { name: "GM_Offline_KR", description: "GM_Offline_KR" },
    distributionPriority: 3,
    distributionRate: 0,
    id: 3,
  },
];

// --- Channel Stock Setting (Product Rate) Mock ---
// OMS-4097: modelPack2(품목군) 검색 시연용. 응답 타입에는 modelPack2 가 없으므로 필터링에만 사용
const mockChannelStockSetting = [
  {
    sku: "TB-PF-0001",
    productCode: "11000001",
    productName: "PERFUME 000 50ml",
    modelPack2: "Perfume",
    rateType: "PRODUCT",
  },
  {
    sku: "TB-PF-0002",
    productCode: "11000002",
    productName: "PERFUME CHAMO 50ml",
    modelPack2: "Perfume",
    rateType: "PRODUCT",
  },
  {
    sku: "TB-PF-0003",
    productCode: "11000003",
    productName: "PERFUME BERGA SAND 50ml",
    modelPack2: "Perfume",
    rateType: "CHANNEL_DEFAULT",
  },
  {
    sku: "TB-LT-0001",
    productCode: "12000001",
    productName: "BODY LOTION 000 250ml",
    modelPack2: "Lotion",
    rateType: "PRODUCT",
  },
  {
    sku: "TB-LT-0002",
    productCode: "12000002",
    productName: "BODY LOTION CHAMO 250ml",
    modelPack2: "Lotion",
    rateType: "CHANNEL_DEFAULT",
  },
  {
    sku: "TB-HC-0001",
    productCode: "13000001",
    productName: "HAND CREAM 000 30ml",
    modelPack2: "Hand Cream",
    rateType: "PRODUCT",
  },
].map((item) => ({
  ...item,
  channelDistributeRates: [
    {
      channelType: {
        name: "TAMBURINS_OFFICIAL_KR",
        description: "TB Official KR",
      },
      distributedRate: 60,
    },
    {
      channelType: { name: "TAMBURINS_NAVER_KR", description: "TB Naver KR" },
      distributedRate: 40,
    },
  ],
}));

const filterChannelStockSetting = (url: string) => {
  const params = new URLSearchParams(url.split("?")[1] ?? "");
  const lower = (v: string) => v.trim().toLowerCase();
  const productCodes = params.getAll("productCodes").map(lower);
  const skus = params.getAll("skus").map(lower);
  const modelPack2s = params.getAll("modelPack2s").map(lower);
  const productName = lower(params.get("productName") ?? "");
  return mockChannelStockSetting.filter((item) => {
    if (productCodes.length)
      return productCodes.includes(lower(item.productCode));
    if (skus.length) return skus.includes(lower(item.sku));
    if (modelPack2s.length) return modelPack2s.includes(lower(item.modelPack2));
    if (productName) return lower(item.productName).includes(productName);
    return true;
  });
};

// --- User Permissions Mock ---
const mockUserPermissions = {
  brands: [
    {
      brand: { name: "GENTLE_MONSTER", description: "GM" },
      corporations: [
        {
          name: "KR",
          channels: [
            { name: "GM_Official_KR", description: "GM_Official_KR" },
            { name: "GM_Official_INT", description: "GM_Official_INT" },
            { name: "GM_KAKAO_KR", description: "GM_KAKAO_KR" },
          ],
        },
        {
          name: "CA",
          channels: [{ name: "GM_Official_CA", description: "GM_Official_CA" }],
        },
        {
          name: "US",
          channels: [{ name: "GM_Official_US", description: "GM_Official_US" }],
        },
        {
          name: "AU",
          channels: [{ name: "GM_Official_AU", description: "GM_Official_AU" }],
        },
      ],
    },
    {
      brand: { name: "ATIISSU", description: "ATS" },
      corporations: [
        {
          name: "KR",
          channels: [
            { name: "ATS_Official_KR", description: "ATS_Official_KR" },
          ],
        },
      ],
    },
    {
      brand: { name: "NUFLAAT", description: "NUF" },
      corporations: [
        {
          name: "KR",
          channels: [
            { name: "NUF_Official_KR", description: "NUF_Official_KR" },
          ],
        },
      ],
    },
  ],
};

// --- Product List Mock (PIM) ---
const mockProductList = {
  pagination: {
    hasNext: false,
    hasPrevious: false,
    pageNo: 1,
    pageSize: 25,
    totalCount: 6,
    totalPages: 1,
  },
  products: [
    {
      skuCode: "GM-KUK-001-BLK",
      sapCode: "SAP-GM-001",
      modelCode: "MDL-KUK-001",
      upcCode: "8809123456001",
      sapName: "Jennie - Kuku 01",
      productType: "SINGLE",
      productInfoStatus: "ACTIVE",
      quantity: 100,
      createdAt: "2024-06-01T00:00:00Z",
      updatedAt: yesterday,
    },
    {
      skuCode: "GM-KUK-002-WHT",
      sapCode: "SAP-GM-002",
      modelCode: "MDL-KUK-002",
      upcCode: "8809123456002",
      sapName: "Jennie - Kuku 02",
      productType: "SINGLE",
      productInfoStatus: "ACTIVE",
      quantity: 60,
      createdAt: "2024-06-01T00:00:00Z",
      updatedAt: twoDaysAgo,
    },
    {
      skuCode: "AT-LPM-001-RSE",
      sapCode: "SAP-AT-001",
      modelCode: "MDL-LPM-001",
      upcCode: "8809123456003",
      sapName: "Lip Mousse - Rose",
      productType: "SINGLE",
      productInfoStatus: "ACTIVE",
      quantity: 150,
      createdAt: "2024-07-01T00:00:00Z",
      updatedAt: yesterday,
    },
    {
      skuCode: "AT-LPM-002-CRL",
      sapCode: "SAP-AT-002",
      modelCode: "MDL-LPM-002",
      upcCode: "8809123456005",
      sapName: "Lip Mousse - Coral",
      productType: "SINGLE",
      productInfoStatus: "ACTIVE",
      quantity: 80,
      createdAt: "2024-07-15T00:00:00Z",
      updatedAt: twoDaysAgo,
    },
    {
      skuCode: "NF-BDL-001",
      sapCode: "SAP-NF-BDL-001",
      modelCode: "MDL-NF-BDL",
      upcCode: "8809123456004",
      sapName: "Nuflaat Starter Set",
      productType: "BUNDLE",
      productInfoStatus: "ACTIVE",
      quantity: 20,
      createdAt: "2024-08-01T00:00:00Z",
      updatedAt: threeDaysAgo,
    },
    {
      skuCode: "GM-SUN-001-TRT",
      sapCode: "SAP-GM-003",
      modelCode: "MDL-SUN-001",
      upcCode: "8809123456006",
      sapName: "Sunglasses - Tortoise",
      productType: "SINGLE",
      productInfoStatus: "INACTIVE",
      quantity: 0,
      createdAt: "2024-05-01T00:00:00Z",
      updatedAt: threeDaysAgo,
    },
  ],
};

// --- Stock History Mock ---
const mockStockHistory = {
  productName: "Jennie - Kuku 01",
  sku: "GM-KUK-001-BLK",
  histories: Array.from({ length: 7 }, (_, i) => {
    const date = new Date(Date.now() - (6 - i) * 86400000);
    return {
      channelStocks: [
        {
          availableQuantity: 40 + i * 2,
          channelType: {
            name: "NUFLAAT_OFFICIAL",
            description: "Nuflaat Official",
          },
          distributedQuantity: 50 + i,
          preorderQuantity: 0,
          shippedQuantity: 10 - i,
          sku: "GM-KUK-001-BLK",
          updatedAt: date.toISOString(),
          usedQuantity: 10 - i,
        },
      ],
      onlineStock: {
        brand: "GENTLE_MONSTER",
        corporation: "US",
        movementQuantity: i * 2,
        quantity: 100 + i * 3,
        safetyQuantity: 5,
        sku: "GM-KUK-001-BLK",
        updatedAt: date.toISOString(),
      },
      timestamp: date.toISOString(),
      totalDistributedQuantity: 50 + i,
      undistributedQuantity: 50 + i * 2,
    };
  }),
};

// --- Order Detail Mock (OrderDetailResponse) ---
const mockOrderDetail = {
  brand: { name: "NUFLAAT", description: "NUF" },
  channelType: { name: "NUF_Official_KR", description: "NUF_Official_KR" },
  corporation: "KR",
  orderId: "ORD-20250201-001",
  orderType: { name: "NORMAL", description: "Normal" },
  orderedAt: yesterday,
  updatedAt: now,
  originOrderNo: "NF-2025020101",
  purchaseNo: "PUR-001",
  shippingFee: 0,
  changeReason: "",
  status: { name: "COMPLETED", description: "Completed" },
  orderer: {
    fullName: "John Doe",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "555-0101",
    phoneCountryNo: "+1",
  },
  recipient: {
    fullName: "John Doe",
    firstName: "John",
    lastName: "Doe",
    phone: "555-0101",
    phoneCountryNo: "+1",
    deliveryMessage: "Leave at front door",
    address: {
      line1: "123 Main Street",
      line2: "Apt 4B",
      city: "New York",
      state: "NY",
      postalCode: "10001",
      countryType: "US",
    },
  },
  items: [
    {
      orderItemId: "OI-001",
      originItemId: "ORIG-001",
      sku: "B00000041",
      productCode: "00000041",
      productName: "웨이브 스푼&포크 듀오 세트",
      upcCode: "8809123456001",
      thumbnailUrl: "",
      sequence: 1,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 1,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 50000,
      subTotal: 50000,
      components: [
        {
          sku: "S16000239",
          productCode: "16000239",
          productName: "기프트 박스",
          category: "Packaging",
          price: 2000,
          quantity: 1,
          shipmentQuantity: 1,
          canceledQuantity: 0,
          returnedQuantity: 0,
          reshippedQuantity: 0,
        },
      ],
      products: [
        {
          sku: "S17000077",
          productCode: "17000077",
          productName: "웨이브 스푼",
          category: "Tableware",
          price: 15000,
          quantity: 2,
          shipmentQuantity: 2,
          canceledQuantity: 0,
          returnedQuantity: 0,
          reshippedQuantity: 2,
        },
        {
          sku: "S17000071",
          productCode: "17000071",
          productName: "웨이브 포크",
          category: "Tableware",
          price: 9000,
          quantity: 2,
          shipmentQuantity: 2,
          canceledQuantity: 0,
          returnedQuantity: 0,
          reshippedQuantity: 0,
        },
      ],
    },
    {
      orderItemId: "OI-002",
      originItemId: "ORIG-002",
      sku: "S11003424",
      productCode: "11003424",
      productName: "BENVEN-GR7",
      upcCode: "8809123456002",
      thumbnailUrl: "",
      sequence: 2,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 1,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 380000,
      subTotal: 380000,
      products: [],
      components: [
        {
          sku: "S14000219",
          productCode: "14000219",
          productName: "167-TINT",
          category: "Eyewear",
          price: 70000,
          quantity: 1,
          shipmentQuantity: 1,
          canceledQuantity: 0,
          returnedQuantity: 0,
          reshippedQuantity: 0,
        },
        {
          sku: "S11500340",
          productCode: "11500340",
          productName: "2025 PACKAGE SET (SUN)",
          category: "Packaging",
          price: 0,
          quantity: 1,
          shipmentQuantity: 1,
          canceledQuantity: 0,
          returnedQuantity: 0,
          reshippedQuantity: 0,
        },
      ],
    },
    {
      orderItemId: "OI-003",
      originItemId: "ORIG-003",
      sku: "S11003422",
      productCode: "11003422",
      productName: "GM Sunglasses",
      upcCode: "8809123456003",
      thumbnailUrl: "",
      sequence: 3,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 1,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 120000,
      subTotal: 120000,
      products: [],
      components: [
        {
          sku: "S11500340",
          productCode: "11500340",
          productName: "2025 PACKAGE SET (SUN)",
          category: "Packaging",
          price: 0,
          quantity: 1,
          shipmentQuantity: 1,
          canceledQuantity: 0,
          returnedQuantity: 0,
          reshippedQuantity: 0,
        },
      ],
    },
    {
      orderItemId: "OI-004",
      originItemId: "ORIG-004",
      sku: "S11005159",
      productCode: "11005159",
      productName: "VERT-02",
      upcCode: "8809123456004",
      thumbnailUrl: "",
      sequence: 4,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 1,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 345,
      subTotal: 345,
      products: [],
      components: [
        {
          sku: "S11500904",
          productCode: "11500904",
          productName: "2026 PACKAGE SET(POCKET-W)",
          category: "Packaging",
          price: 0,
          quantity: 1,
          shipmentQuantity: 1,
          canceledQuantity: 0,
          returnedQuantity: 0,
          reshippedQuantity: 0,
        },
      ],
    },
    {
      orderItemId: "OI-005",
      originItemId: "ORIG-005",
      sku: "S16000271",
      productCode: "16000271",
      productName: "2026 VEGGIE KEYCHAIN",
      upcCode: "8809123456005",
      thumbnailUrl: "",
      sequence: 5,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 1,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 0,
      subTotal: 0,
      products: [],
      components: [],
    },
  ],
  payments: [
    {
      currency: "KRW",
      method: "CREDIT_CARD",
      paidAmount: 620000,
      paidAt: yesterday,
      shippingFee: 0,
      taxAmount: 0,
      dutyAmount: 0,
      transactionNo: "TXN-20250201-001",
    },
  ],
  shipments: [
    {
      id: "SHP-001",
      shipmentNo: "SHIP-20250201-001",
      wmsNo: "WMS-001",
      status: { name: "PICKING_REQUESTED", description: "Picking Requested" },
      event: "PICK_REQUEST",
      shippedAt: null,
      updatedAt: now,
      trackingUrl: "",
      cancelReason: "",
      recipient: {
        fullName: "John Doe",
        firstName: "John",
        lastName: "Doe",
        phone: "555-0101",
        phoneCountryNo: "+1",
        address: {
          line1: "123 Main Street",
          line2: "Apt 4B",
          city: "New York",
          state: "NY",
          postalCode: "10001",
          countryType: "US",
        },
      },
      delivery: {
        carrierCode: "UPS",
        trackingNo: "1Z999AA10123456784",
        deliveryType: "STANDARD",
      },
      deliveries: [
        {
          trackingNo: "1Z999AA10123456784",
          trackingUrl: "https://www.ups.com/track?tracknum=1Z999AA10123456784",
        },
      ],
      items: [
        {
          shipmentItemId: "SI-001",
          orderItemId: "OI-001",
          originItemId: "ORIG-001",
          sku: "B00000041",
          productCode: "00000041",
          productName: "웨이브 스푼&포크 듀오 세트",
          thumbnailUrl: "",
          sequence: 1,
          shipmentQuantity: 1,
          shippedQuantity: 1,
          canceledQuantity: 0,
          components: [
            {
              sku: "S16000239",
              productCode: "16000239",
              productName: "기프트 박스",
              category: "Packaging",
              price: 2000,
              quantity: 1,
            },
          ],
          products: [
            {
              sku: "S17000077",
              productCode: "17000077",
              productName: "웨이브 스푼",
              category: "Tableware",
              price: 15000,
              quantity: 2,
            },
            {
              sku: "S17000071",
              productCode: "17000071",
              productName: "웨이브 포크",
              category: "Tableware",
              price: 9000,
              quantity: 2,
            },
          ],
        },
        {
          shipmentItemId: "SI-002",
          orderItemId: "OI-002",
          originItemId: "ORIG-002",
          sku: "S11003424",
          productCode: "11003424",
          productName: "BENVEN-GR7",
          thumbnailUrl: "",
          sequence: 2,
          shipmentQuantity: 1,
          shippedQuantity: 1,
          canceledQuantity: 0,
          products: [],
          components: [
            {
              sku: "S14000219",
              productCode: "14000219",
              productName: "167-TINT",
              category: "Eyewear",
              price: 70000,
              quantity: 1,
            },
            {
              sku: "S11500340",
              productCode: "11500340",
              productName: "2025 PACKAGE SET (SUN)",
              category: "Packaging",
              price: 0,
              quantity: 1,
            },
          ],
        },
        {
          shipmentItemId: "SI-003",
          orderItemId: "OI-003",
          originItemId: "ORIG-003",
          sku: "S11003422",
          productCode: "11003422",
          productName: "GM Sunglasses",
          thumbnailUrl: "",
          sequence: 3,
          shipmentQuantity: 1,
          shippedQuantity: 1,
          canceledQuantity: 0,
          products: [],
          components: [
            {
              sku: "S11500340",
              productCode: "11500340",
              productName: "2025 PACKAGE SET (SUN)",
              category: "Packaging",
              price: 0,
              quantity: 1,
            },
          ],
        },
        {
          shipmentItemId: "SI-004",
          orderItemId: "OI-004",
          originItemId: "ORIG-004",
          sku: "S11005159",
          productCode: "11005159",
          productName: "VERT-02",
          thumbnailUrl: "",
          sequence: 4,
          shipmentQuantity: 1,
          shippedQuantity: 1,
          canceledQuantity: 0,
          products: [],
          components: [
            {
              sku: "S11500904",
              productCode: "11500904",
              productName: "2026 PACKAGE SET(POCKET-W)",
              category: "Packaging",
              price: 0,
              quantity: 1,
            },
          ],
        },
        {
          shipmentItemId: "SI-005",
          orderItemId: "OI-005",
          originItemId: "ORIG-005",
          sku: "S16000271",
          productCode: "16000271",
          productName: "2026 VEGGIE KEYCHAIN",
          thumbnailUrl: "",
          sequence: 5,
          shipmentQuantity: 1,
          shippedQuantity: 1,
          canceledQuantity: 0,
          products: [],
          components: [],
        },
      ],
    },
    {
      id: "SHP-002",
      shipmentNo: "SHIP-20250201-002",
      wmsNo: "WMS-002",
      status: { name: "PICKED", description: "Picked" },
      event: "PICK",
      shippedAt: null,
      updatedAt: now,
      trackingUrl: "",
      cancelReason: "",
      recipient: {
        fullName: "John Doe",
        firstName: "John",
        lastName: "Doe",
        phone: "555-0101",
        phoneCountryNo: "+1",
        address: {
          line1: "123 Main Street",
          line2: "Apt 4B",
          city: "New York",
          state: "NY",
          postalCode: "10001",
          countryType: "US",
        },
      },
      delivery: {
        carrierCode: "UPS",
        trackingNo: "",
        deliveryType: "STANDARD",
      },
      deliveries: [],
      items: [
        {
          shipmentItemId: "SI-101",
          orderItemId: "OI-001",
          originItemId: "ORIG-001",
          sku: "B00000041",
          productCode: "00000041",
          productName: "웨이브 스푼&포크 듀오 세트",
          thumbnailUrl: "",
          sequence: 1,
          shipmentQuantity: 1,
          shippedQuantity: 1,
          canceledQuantity: 0,
          components: [
            {
              sku: "S16000239",
              productCode: "16000239",
              productName: "기프트 박스",
              category: "Packaging",
              price: 2000,
              quantity: 1,
            },
          ],
          products: [
            {
              sku: "S17000077",
              productCode: "17000077",
              productName: "웨이브 스푼",
              category: "Tableware",
              price: 15000,
              quantity: 2,
            },
            {
              sku: "S17000071",
              productCode: "17000071",
              productName: "웨이브 포크",
              category: "Tableware",
              price: 9000,
              quantity: 2,
            },
          ],
        },
      ],
    },
  ],
  refundPayments: [],
};

// --- 배송비를 계좌이체로 환불한 주문 상세 ---
// 반품(환불) 시 고객이 부담한 배송비를 계좌이체(DIRECT_DEPOSIT)로 별도 환불
// → Payment Info 에 DIRECT_DEPOSIT Refund 라인이 1건 추가됨
// --- GM US INTELLIGENT EYEWEAR 포함 주문 상세 (ORD-20250201-023) ---
// - Brand&Corp GM US + category "INTELLIGENT EYEWEAR" 제품 1개 이상 → Return 사유를 전용 사유로 노출
const IE_ORDER_ITEMS = [
  {
    orderItemId: "OI-023-1",
    originItemId: "ORIG-023-1",
    sku: "S11009001",
    productCode: "11009001",
    productName: "GM X GOOGLE SMART GLASSES 01",
    category: "INTELLIGENT EYEWEAR",
    upcCode: "8809123459001",
    thumbnailUrl: "",
    sequence: 1,
    orderedQuantity: 1,
    shipmentQuantity: 1,
    shippedQuantity: 1,
    canceledQuantity: 0,
    returnedQuantity: 0,
    reshippedQuantity: 0,
    allocateQuantity: 1,
    price: 599,
    subTotal: 599,
    products: [],
    components: [],
  },
  {
    orderItemId: "OI-023-2",
    originItemId: "ORIG-023-2",
    sku: "S11003422",
    productCode: "11003422",
    productName: "GM Sunglasses",
    upcCode: "8809123456003",
    thumbnailUrl: "",
    sequence: 2,
    orderedQuantity: 1,
    shipmentQuantity: 1,
    shippedQuantity: 1,
    canceledQuantity: 0,
    returnedQuantity: 0,
    reshippedQuantity: 0,
    allocateQuantity: 1,
    price: 290,
    subTotal: 290,
    products: [],
    components: [
      {
        sku: "S11500340",
        productCode: "11500340",
        productName: "2025 PACKAGE SET (SUN)",
        category: "Packaging",
        price: 0,
        quantity: 1,
        shipmentQuantity: 1,
        canceledQuantity: 0,
        returnedQuantity: 0,
        reshippedQuantity: 0,
      },
    ],
  },
];

const mockIntelligentEyewearOrderDetail = {
  ...mockOrderDetail,
  brand: { name: "GENTLE_MONSTER", description: "GM" },
  channelType: { name: "GM_Official_US", description: "GM_Official_US" },
  corporation: "US",
  orderId: "ORD-20250201-023",
  originOrderNo: "GM-2025020123",
  purchaseNo: "PUR-023",
  orderedAt: threeDaysAgo,
  status: { name: "COMPLETED", description: "Completed" },
  tags: "",
  receiveMethod: "Delivery",
  orderer: {
    ...mockOrderDetail.orderer,
    fullName: "Olivia Bennett",
    firstName: "Olivia",
    lastName: "Bennett",
    email: "olivia.bennett@example.com",
    phone: "555-0123",
  },
  recipient: {
    ...mockOrderDetail.recipient,
    fullName: "Olivia Bennett",
    firstName: "Olivia",
    lastName: "Bennett",
    phone: "555-0123",
  },
  items: IE_ORDER_ITEMS,
  payments: [
    {
      currency: "USD",
      method: "CREDIT_CARD",
      paidAmount: 889,
      paidAt: threeDaysAgo,
      shippingFee: 0,
      taxAmount: 0,
      dutyAmount: 0,
      transactionNo: "TXN-20250201-023",
    },
  ],
  shipments: [
    {
      ...mockOrderDetail.shipments[0],
      id: "SHP-023",
      shipmentNo: "SHIP-20250201-023",
      wmsNo: "WMS-023",
      status: { name: "DELIVERED", description: "Delivered" },
      event: "DELIVERED",
      shippedAt: twoDaysAgo,
      recipient: {
        ...mockOrderDetail.shipments[0].recipient,
        fullName: "Olivia Bennett",
        firstName: "Olivia",
        lastName: "Bennett",
        phone: "555-0123",
      },
      items: IE_ORDER_ITEMS.map(
        ({
          orderItemId,
          originItemId,
          sku,
          productCode,
          productName,
          sequence,
          category,
          components,
        }) => ({
          shipmentItemId: `SI-${orderItemId}`,
          orderItemId,
          originItemId,
          sku,
          productCode,
          productName,
          category,
          thumbnailUrl: "",
          sequence,
          shipmentQuantity: 1,
          shippedQuantity: 1,
          canceledQuantity: 0,
          // INTELLIGENT EYEWEAR 만 시리얼 채번 (수량별 1개)
          serialNumbers:
            category === "INTELLIGENT EYEWEAR" ? ["GIE1A2K0910023"] : undefined,
          components,
          products: [],
        }),
      ),
    },
  ],
};

// --- GM US INTELLIGENT EYEWEAR 시리얼 노출 확인용 (ORD-20250201-028) ---
// - 제품 구성 · 출고 3건은 IE_SERIAL_028_ITEMS 주석 참고
// - 출고 3건 모두 Delivered → 주문 Completed (전체 배송완료), 반품 · 교환은 배송완료 건 기준
//   · 0281 / 0282 → 반품 2건, 0283(렌즈 묶음 출고분) → 교환 EXC-028-1, IE 02 0920114 → 교환 EXC-028-2
// - 교환 EXC-028-1 Exchanged: 회수 0283 → 새 unit 0960281 출고(Shipped)
// - 교환 EXC-028-2 Received: 회수 IE 02 0920114 대기("Available after Inspected"), 교환 출고 없음
// - 재출고 RS-028-1 Shipped(새 unit 0970281) / RS-028-2 Picking Requested(대기)
const IE_SERIAL_ORDER_ITEMS = [
  {
    ...IE_ORDER_ITEMS[0],
    orderItemId: "OI-028-1",
    originItemId: "ORIG-028-1",
    orderedQuantity: 2,
    shipmentQuantity: 2,
    shippedQuantity: 2,
    allocateQuantity: 2,
    subTotal: 1198,
  },
  {
    ...IE_ORDER_ITEMS[0],
    orderItemId: "OI-028-2",
    originItemId: "ORIG-028-2",
    sku: "S11009002",
    productCode: "11009002",
    productName: "GM X GOOGLE SMART GLASSES 02",
    upcCode: "8809123459002",
    sequence: 2,
    shippedQuantity: 0,
    price: 649,
    subTotal: 649,
  },
  { ...IE_ORDER_ITEMS[1], orderItemId: "OI-028-3", sequence: 3 },
];

const toIeShipmentItem = (
  item: {
    orderItemId: string;
    originItemId: string;
    sku: string;
    productCode: string;
    productName: string;
    sequence: number;
    shipmentQuantity: number;
    components?: unknown[];
  },
  shippedQuantity: number,
  serialNumbers?: string[],
) => ({
  shipmentItemId: `SI-${item.orderItemId}`,
  orderItemId: item.orderItemId,
  originItemId: item.originItemId,
  sku: item.sku,
  productCode: item.productCode,
  productName: item.productName,
  category: (item as { category?: string }).category,
  thumbnailUrl: "",
  sequence: item.sequence,
  shipmentQuantity: item.shipmentQuantity,
  shippedQuantity,
  canceledQuantity: 0,
  serialNumbers,
  components: item.components,
  products: [],
});

// 028 제품 구성 (Lens 태그 주문)
// - IE 01 (S11009001) x3 — 변색렌즈 없음
// - IE 01 (S11009001) x1 + 변색렌즈 — 동일 SKU 별도 주문 라인, 렌즈는 패키지처럼 하위 구성품(└)으로 묶임
// - IE 02 (S11009002) x1, GM Sunglasses x1 — 다른 SKU
// 출고 3건
// - SHIP-028-1: IE 01 x2 (변색 없이 제품만) → 0281 / 0282
// - SHIP-028-2: 같은 SKU IE 01 렌즈 미포함 x1(0284) + 렌즈 포함 x1(0283) 함께 출고
//   → 시리얼 표는 같은 SKU 로 합쳐서 1/2, 2/2 노출 (렌즈는 IE 아님 → 시리얼 대상 아님)
// - SHIP-028-3: IE 02 x1 + 선글라스 x1 (다른 SKU 1개씩) → IE 02 0920114
const IE_SERIAL_028_ITEMS = [
  {
    ...IE_SERIAL_ORDER_ITEMS[0],
    orderItemId: "OI-028-1",
    originItemId: "ORIG-028-1",
    sequence: 1,
    orderedQuantity: 3,
    shipmentQuantity: 3,
    shippedQuantity: 3,
    allocateQuantity: 3,
    subTotal: 1797,
  },
  {
    ...IE_SERIAL_ORDER_ITEMS[0],
    orderItemId: "OI-028-4",
    originItemId: "ORIG-028-4",
    sequence: 2,
    orderedQuantity: 1,
    shipmentQuantity: 1,
    shippedQuantity: 1,
    allocateQuantity: 1,
    subTotal: 599,
    // 변색렌즈: 제품당 부가제품(component) → 패키지처럼 "└" 하위 row 로 노출
    components: [
      {
        sku: "S11900101",
        productCode: "11900101",
        productName: "GM X GOOGLE PHOTOCHROMIC LENS (GREY)",
        category: "LENS",
        price: 150,
        quantity: 1,
        shipmentQuantity: 1,
        canceledQuantity: 0,
        returnedQuantity: 0,
        reshippedQuantity: 0,
      },
    ],
  },
  {
    ...IE_SERIAL_ORDER_ITEMS[1],
    sequence: 3,
    shippedQuantity: 1,
  },
  { ...IE_SERIAL_ORDER_ITEMS[2], sequence: 4 },
];

const mockIeSerialOrderDetail = {
  ...mockIntelligentEyewearOrderDetail,
  orderId: "ORD-20250201-028",
  originOrderNo: "GM-2025020128",
  purchaseNo: "PUR-028",
  tags: "Lens",
  status: { name: "COMPLETED", description: "Completed" },
  items: IE_SERIAL_028_ITEMS,
  payments: [
    { ...mockIntelligentEyewearOrderDetail.payments[0], paidAmount: 3485 },
  ],
  shipments: [
    {
      ...mockIntelligentEyewearOrderDetail.shipments[0],
      id: "SHP-028-1",
      shipmentNo: "SHIP-20250201-028-1",
      wmsNo: "WMS-028-1",
      status: { name: "DELIVERED", description: "Delivered" },
      event: "DELIVERED",
      items: [
        toIeShipmentItem(
          { ...IE_SERIAL_028_ITEMS[0], shipmentQuantity: 2 },
          2,
          ["GIE1A2K0910281", "GIE1A2K0910282"],
        ),
      ],
    },
    {
      ...mockIntelligentEyewearOrderDetail.shipments[0],
      id: "SHP-028-2",
      shipmentNo: "SHIP-20250201-028-2",
      wmsNo: "WMS-028-2",
      status: { name: "DELIVERED", description: "Delivered" },
      event: "DELIVERED",
      items: [
        // 같은 SKU: 렌즈 미포함 IE 01 x1 + 렌즈 포함 IE 01 x1(components) 함께 출고
        {
          ...toIeShipmentItem(
            { ...IE_SERIAL_028_ITEMS[0], shipmentQuantity: 1 },
            1,
            ["GIE1A2K0910284"],
          ),
          shipmentItemId: "SI-OI-028-1-2",
        },
        toIeShipmentItem(IE_SERIAL_028_ITEMS[1], 1, ["GIE1A2K0910283"]),
      ],
    },
    {
      ...mockIntelligentEyewearOrderDetail.shipments[0],
      id: "SHP-028-3",
      shipmentNo: "SHIP-20250201-028-3",
      wmsNo: "WMS-028-3",
      status: { name: "DELIVERED", description: "Delivered" },
      event: "DELIVERED",
      items: [
        toIeShipmentItem(IE_SERIAL_028_ITEMS[2], 1, ["GIE1B7M0920114"]),
        toIeShipmentItem(IE_SERIAL_028_ITEMS[3], 1),
      ],
    },
  ],
};

// --- GM KR INTELLIGENT EYEWEAR Store Pickup 주문 (ORD-20250201-029 / 030) ---
// - Receive Method = Store Pickup, shipments 없음 → Store Pickup Info 섹션에 시리얼 노출
// - 시리얼은 Completed(고객 픽업 완료)일 때만 조회 가능
// - 029: Completed → 시리얼 2개 노출 / 030: Pickup Requested · 031: Prepared → "Available after Completed"
const makeIeStorePickupOrderDetail = (
  orderId: string,
  status: { name: string; description: string },
  serialNumbers?: string[],
) => ({
  ...mockIeSerialOrderDetail,
  brand: { name: "GENTLE_MONSTER", description: "GM" },
  channelType: { name: "GM_Official_KR", description: "GM_Official_KR" },
  corporation: "KR",
  orderId,
  originOrderNo: `GM-${orderId.slice(4).replace(/-/g, "")}`,
  purchaseNo: `PUR-${orderId.slice(-3)}`,
  receiveMethod: "Store Pickup",
  // 주문 Completed 는 매장픽업 완료(completeByStorePickup) 시점 → 그 전은 Collected
  status:
    status.name === "COMPLETED"
      ? { name: "COMPLETED", description: "Completed" }
      : { name: "COLLECTED", description: "Collected" },
  items: [{ ...IE_SERIAL_ORDER_ITEMS[0], price: 790000, subTotal: 1580000 }],
  payments: [
    {
      ...mockIntelligentEyewearOrderDetail.payments[0],
      currency: "KRW",
      paidAmount: 1580000,
    },
  ],
  shipments: [],
  storePickups: [
    {
      id: `SPU-${orderId.slice(4)}`,
      event:
        status.name === "PICKUP_REQUESTED"
          ? "CREATE"
          : status.name === "COMPLETED"
            ? "COMPLETE"
            : "PREPARE",
      status,
      updatedAt: now,
      pickupStore: { storeCode: "GM-KR-HAUS", storeName: "HAUS DOSAN" },
      items: [
        {
          storePickupItemId: `SPI-${orderId.slice(-3)}-1`,
          orderItemId: IE_SERIAL_ORDER_ITEMS[0].orderItemId,
          sku: IE_SERIAL_ORDER_ITEMS[0].sku,
          productCode: IE_SERIAL_ORDER_ITEMS[0].productCode,
          productName: IE_SERIAL_ORDER_ITEMS[0].productName,
          category: "INTELLIGENT EYEWEAR",
          quantity: 2,
          serialNumbers,
          thumbnailUrl: "",
        },
      ],
    },
  ],
});

const mockIeStorePickupCompletedOrderDetail = makeIeStorePickupOrderDetail(
  "ORD-20250201-029",
  { name: "COMPLETED", description: "Completed" },
  ["GIE1A2K0950291", "GIE1A2K0950292"],
);
// Prepared: 창고→매장 출고 시 채번은 되었지만 Completed 전이라 조회 불가
const mockIeStorePickupPreparedOrderDetail = makeIeStorePickupOrderDetail(
  "ORD-20250201-031",
  { name: "PREPARED", description: "Prepared" },
  ["GIE1A2K0950311", "GIE1A2K0950312"],
);
// 프로토타입 상태 변경용 예시 시리얼 (Completed 전에는 화면에서 숨김)
const mockIeStorePickupRequestedOrderDetail = makeIeStorePickupOrderDetail(
  "ORD-20250201-030",
  { name: "PICKUP_REQUESTED", description: "Pickup Requested" },
  ["GIE1A2K0950301", "GIE1A2K0950302"],
);

const mockDirectDepositOrderDetail = {
  ...mockOrderDetail,
  orderId: "ORD-20250201-018",
  originOrderNo: "NF-2025020118",
  purchaseNo: "PUR-018",
  orderedAt: threeDaysAgo,
  orderer: {
    ...mockOrderDetail.orderer,
    fullName: "Jiwoo Park",
    firstName: "Jiwoo",
    lastName: "Park",
    email: "jiwoo.park@example.com",
    phone: "10-5555-0118",
    phoneCountryNo: "+82",
  },
  payments: [
    {
      currency: "KRW",
      method: "NAVER_PAY",
      paidAmount: 620000,
      paidAt: threeDaysAgo,
      shippingFee: 0,
      taxAmount: 0,
      dutyAmount: 0,
      transactionNo: "01a0320c-c5a5-16b4-57d6-80a3ed24f9c1",
    },
  ],
  refundPayments: [
    {
      createdBy: "cs.manager",
      reason: "PRODUCT_DEFECT",
      refundPayments: [
        {
          currency: "KRW",
          method: "NAVER_PAY",
          refundAmount: 620000,
          refundAt: yesterday,
          shippingFee: 0,
          taxAmount: 0,
          dutyAmount: 0,
          transactionNo: "01a0320c-c5a5-16b4-57d6-80a3ed24f9c1",
        },
        {
          currency: "KRW",
          method: "DIRECT_DEPOSIT",
          refundAmount: 3000,
          refundAt: now,
          // 계좌이체 환불 금액은 전액 배송비
          shippingFee: 3000,
          taxAmount: 0,
          dutyAmount: 0,
          transactionNo: "DD-20250201-018",
          note: "Shipping fee",
        },
      ],
    },
  ],
};

// --- 반품 배송비를 고객이 추가결제한 주문 상세 ---
// 고객 귀책 반품 시 반품 배송비(5,000 KRW)를 환불금 차감 대신 별도 추가결제
// - ORD-025 (반품 확정): Payment Info 에 Payment(추가결제 배송비) + Refund(상품 금액 전액) 노출
// - ORD-026 (반품 확정 전): Payment Info 는 원 결제만, 배송비 납부 정보는 Return Detail 에 노출
const ADDITIONAL_SHIPPING_FEE = 5000;
const makeAdditionalShippingFeeOrder = (
  n: string,
  name: { fullName: string; firstName: string; lastName: string },
  email: string,
  phone: string,
) => ({
  ...mockOrderDetail,
  orderId: `ORD-20250201-0${n}`,
  originOrderNo: `NF-20250201${n}`,
  purchaseNo: `PUR-0${n}`,
  orderedAt: threeDaysAgo,
  orderer: {
    ...mockOrderDetail.orderer,
    ...name,
    email,
    phone,
    phoneCountryNo: "+82",
  },
  recipient: {
    ...mockOrderDetail.recipient,
    ...name,
    phone,
    phoneCountryNo: "+82",
  },
});

const mockAdditionalShippingFeeRefundedOrderDetail = {
  ...makeAdditionalShippingFeeOrder(
    "25",
    { fullName: "Minji Han", firstName: "Minji", lastName: "Han" },
    "minji.han@example.com",
    "10-5555-0125",
  ),
  payments: [
    {
      currency: "KRW",
      method: "NAVER_PAY",
      paidAmount: 620000,
      paidAt: threeDaysAgo,
      shippingFee: 0,
      taxAmount: 0,
      dutyAmount: 0,
      transactionNo: "01a0320c-c5a5-16b4-57d6-80a3ed24f925",
    },
  ],
  // 반품 확정 시 고객이 추가결제한 반품 배송비 — Payment Info 에 Type Refund, 양수 금액으로 기록
  shippingFeeCharges: [
    {
      currency: "KRW",
      method: "CREDIT_CARD",
      amount: ADDITIONAL_SHIPPING_FEE,
      chargedAt: yesterday,
      transactionNo: "AP-20250201-025",
      note: "Return shipping fee",
    },
  ],
  refundPayments: [
    {
      createdBy: "cs.manager",
      reason: "CHANGE_OF_MIND",
      refundPayments: [
        // 배송비를 별도 결제했으므로 상품 금액은 차감 없이 전액 환불
        {
          currency: "KRW",
          method: "NAVER_PAY",
          refundAmount: 620000,
          refundAt: now,
          shippingFee: 0,
          taxAmount: 0,
          dutyAmount: 0,
          transactionNo: "01a0320c-c5a5-16b4-57d6-80a3ed24f925",
          note: "CHANGE_OF_MIND",
        },
      ],
    },
  ],
};

const mockAdditionalShippingFeePendingOrderDetail = {
  ...makeAdditionalShippingFeeOrder(
    "26",
    { fullName: "Doyun Lee", firstName: "Doyun", lastName: "Lee" },
    "doyun.lee@example.com",
    "10-5555-0126",
  ),
  // 반품 확정 전 — 원 결제만 노출 (추가결제 배송비는 확정 시 Payment 로 기록)
  payments: [
    {
      currency: "KRW",
      method: "NAVER_PAY",
      paidAmount: 620000,
      paidAt: threeDaysAgo,
      shippingFee: 0,
      taxAmount: 0,
      dutyAmount: 0,
      transactionNo: "01a0320c-c5a5-16b4-57d6-80a3ed24f926",
    },
  ],
  refundPayments: [],
};

// - ORD-027 (반품 확정, 배송비 환불금 차감): 추가결제 없이 Refund 1건(상품 금액 − 배송비)만 노출
const mockDeductShippingFeeRefundedOrderDetail = {
  ...makeAdditionalShippingFeeOrder(
    "27",
    { fullName: "Seoyeon Choi", firstName: "Seoyeon", lastName: "Choi" },
    "seoyeon.choi@example.com",
    "10-5555-0127",
  ),
  payments: [
    {
      currency: "KRW",
      method: "NAVER_PAY",
      paidAmount: 620000,
      paidAt: threeDaysAgo,
      shippingFee: 0,
      taxAmount: 0,
      dutyAmount: 0,
      transactionNo: "01a0320c-c5a5-16b4-57d6-80a3ed24f927",
    },
  ],
  refundPayments: [
    {
      createdBy: "cs.manager",
      reason: "CHANGE_OF_MIND",
      refundPayments: [
        // 반품 배송비(5,000)를 차감한 금액만 환불 → Note 에 배송비 코멘트 노출
        {
          currency: "KRW",
          method: "NAVER_PAY",
          refundAmount: 620000 - ADDITIONAL_SHIPPING_FEE,
          refundAt: now,
          shippingFee: ADDITIONAL_SHIPPING_FEE,
          taxAmount: 0,
          dutyAmount: 0,
          transactionNo: "01a0320c-c5a5-16b4-57d6-80a3ed24f927",
        },
      ],
    },
  ],
};

// --- 기프트카드로 결제한 주문 상세 (Paid with Gift Card) ---
// Payment Info의 Method가 GIFT_CARD이고 Note에 기프트카드 시리얼번호가 들어감
const mockGiftCardPaidOrderDetail = {
  ...mockOrderDetail,
  brand: { name: "GENTLE_MONSTER", description: "GM" },
  channelType: {
    name: "GM_Official_INT",
    description: "GM_Official_INT",
  },
  corporation: "KR",
  orderId: "ORD-20250201-009",
  originOrderNo: "GM-2025020109",
  purchaseNo: "PUR-009",
  shippingFee: 0,
  orderer: {
    ...mockOrderDetail.orderer,
    fullName: "Sophia Lee",
    firstName: "Sophia",
    lastName: "Lee",
    email: "sophia.lee@example.com",
    phone: "555-0109",
  },
  recipient: {
    ...mockOrderDetail.recipient,
    fullName: "Sophia Lee",
    firstName: "Sophia",
    lastName: "Lee",
    phone: "555-0109",
  },
  items: [
    {
      orderItemId: "OI-001",
      originItemId: "ORIG-001",
      sku: "S11003422",
      productCode: "11003422",
      productName: "GM Sunglasses",
      upcCode: "8809123456003",
      thumbnailUrl: "",
      sequence: 1,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 1,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 300000,
      subTotal: 300000,
      products: [],
      components: [],
    },
  ],
  payments: [
    {
      currency: "KRW",
      method: "GIFTCARD",
      giftCardSerial: "F9D1-06DH-RYAV",
      paidAmount: 300000,
      paidAt: yesterday,
      shippingFee: 0,
      taxAmount: 0,
      dutyAmount: 0,
      transactionNo: "TXN-20250201-009",
    },
  ],
  shipments: [
    {
      id: "SHP-009",
      shipmentNo: "SHIP-20250201-009",
      wmsNo: "WMS-009",
      status: { name: "SHIPPED", description: "Shipped" },
      event: "SHIP",
      shippedAt: now,
      updatedAt: now,
      trackingUrl: "",
      cancelReason: "",
      recipient: {
        fullName: "Sophia Lee",
        firstName: "Sophia",
        lastName: "Lee",
        phone: "555-0109",
        phoneCountryNo: "+1",
        address: {
          line1: "123 Main Street",
          line2: "Apt 4B",
          city: "New York",
          state: "NY",
          postalCode: "10001",
          countryType: "US",
        },
      },
      delivery: {
        carrierCode: "UPS",
        trackingNo: "1Z999AA10123456709",
        deliveryType: "STANDARD",
      },
      deliveries: [
        {
          trackingNo: "1Z999AA10123456709",
          trackingUrl: "https://www.ups.com/track?tracknum=1Z999AA10123456709",
        },
      ],
      items: [
        {
          shipmentItemId: "SI-001",
          orderItemId: "OI-001",
          originItemId: "ORIG-001",
          sku: "S11003422",
          productCode: "11003422",
          productName: "GM Sunglasses",
          thumbnailUrl: "",
          sequence: 1,
          shipmentQuantity: 1,
          shippedQuantity: 1,
          canceledQuantity: 0,
          products: [],
          components: [],
        },
      ],
    },
  ],
  refundPayments: [],
};

// --- 기프트카드를 구매한 주문 상세 (Purchased a Gift Card) ---
// Payment는 일반주문과 동일, 상품이 기프트카드이며 상품명 아래 시리얼번호가 노출됨
const mockGiftCardPurchaseOrderDetail = {
  ...mockOrderDetail,
  brand: { name: "GENTLE_MONSTER", description: "GM" },
  channelType: {
    name: "GM_Official_INT",
    description: "GM_Official_INT",
  },
  corporation: "KR",
  orderId: "ORD-20250201-010",
  originOrderNo: "GM-2025020110",
  purchaseNo: "PUR-010",
  shippingFee: 0,
  orderer: {
    ...mockOrderDetail.orderer,
    fullName: "Daniel Cho",
    firstName: "Daniel",
    lastName: "Cho",
    email: "daniel.cho@example.com",
    phone: "555-0110",
  },
  recipient: {
    ...mockOrderDetail.recipient,
    fullName: "Daniel Cho",
    firstName: "Daniel",
    lastName: "Cho",
    phone: "555-0110",
  },
  items: [
    {
      orderItemId: "OI-001",
      originItemId: "ORIG-001",
      sku: "40000022",
      productCode: "40000022",
      productName: "2025 GIFT CARD KR 30",
      // 기프트카드 시리얼번호 (Ordered Product Info에서 상품명 아래 노출)
      giftCardSerial: "F9D1-06DH-RYAV",
      upcCode: "",
      thumbnailUrl: "",
      sequence: 1,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 1,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 300000,
      subTotal: 300000,
      products: [],
      components: [],
    },
  ],
  payments: [
    {
      currency: "KRW",
      method: "CREDIT_CARD",
      paidAmount: 300000,
      paidAt: yesterday,
      shippingFee: 0,
      taxAmount: 0,
      dutyAmount: 0,
      transactionNo: "TXN-20250201-010",
    },
  ],
  shipments: [
    {
      id: "SHP-010",
      shipmentNo: "SHIP-20250201-010",
      wmsNo: "WMS-010",
      status: { name: "SHIPPED", description: "Shipped" },
      event: "SHIP",
      shippedAt: now,
      updatedAt: now,
      trackingUrl: "",
      cancelReason: "",
      recipient: {
        fullName: "Daniel Cho",
        firstName: "Daniel",
        lastName: "Cho",
        phone: "555-0110",
        phoneCountryNo: "+1",
        address: {
          line1: "123 Main Street",
          line2: "Apt 4B",
          city: "New York",
          state: "NY",
          postalCode: "10001",
          countryType: "US",
        },
      },
      delivery: {
        carrierCode: "UPS",
        trackingNo: "1Z999AA10123456710",
        deliveryType: "STANDARD",
      },
      deliveries: [
        {
          trackingNo: "1Z999AA10123456710",
          trackingUrl: "https://www.ups.com/track?tracknum=1Z999AA10123456710",
        },
      ],
      items: [
        {
          shipmentItemId: "SI-001",
          orderItemId: "OI-001",
          originItemId: "ORIG-001",
          sku: "40000022",
          productCode: "40000022",
          productName: "2025 GIFT CARD KR 30",
          thumbnailUrl: "",
          sequence: 1,
          shipmentQuantity: 1,
          shippedQuantity: 1,
          canceledQuantity: 0,
          products: [],
          components: [],
        },
      ],
    },
  ],
  refundPayments: [],
};

// --- 프로모션 증정 주문 상세 (제품당 PACKAGE + 주문당 GWP·증정품) ---
// Ordered Product Info / Shipment Info의 Category 컬럼 확인용 주문
// - 0원 제품은 Category = PACKAGE, 그 외는 SUNGLASS
// - isGwp: true 인 제품은 Category = GWP (Product Name 에 별도 태그 없음)
// - 응답에 category(PERFUME/PACKAGE/SUNGLASS)가 명시되면 가격 판별보다 우선 적용
// - 주문 Tags = Promotion (Order Detail 의 Order Type 옆 · 리스트 Tags 컬럼에 노출)
// - No.1/2: 주문 제품 2개, 각각 제품당 PACKAGE 보유 (제품에 매칭된 패키지 → 하위 "└" row, Category = PACKAGE)
// - No.3  : 주문당 GWP (제품과 같은 레벨, Category = GWP)
// - No.4  : 주문당 증정 HAIR PERFUME 80ML RIBBON (0원, category "PERFUME" 명시)
const mockPromotionOrderDetail = {
  ...mockOrderDetail,
  brand: { name: "NUFLAAT", description: "NUF" },
  channelType: { name: "NUF_Official_KR", description: "NUF_Official_KR" },
  corporation: "KR",
  orderId: "ORD-20250201-014",
  originOrderNo: "NF-2025020114",
  purchaseNo: "PUR-014",
  orderType: { name: "NORMAL", description: "Normal" },
  tags: "Promotion",
  status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
  shippingFee: 0,
  orderer: {
    fullName: "Sora Kim",
    firstName: "Sora",
    lastName: "Kim",
    email: "sora.kim@example.com",
    phone: "10-5555-0114",
    phoneCountryNo: "82",
  },
  recipient: {
    fullName: "Sora Kim",
    firstName: "Sora",
    lastName: "Kim",
    phone: "10-5555-0114",
    phoneCountryNo: "82",
    deliveryMessage: "부재 시 경비실에 맡겨주세요",
    address: {
      line1: "강남대로 123",
      line2: "5층",
      city: "서울",
      state: "서울특별시",
      postalCode: "06134",
      countryType: "KR",
    },
  },
  items: [
    // 주문 제품 1 + 제품당 PACKAGE(하위 "└" row, 0원 → Category = PACKAGE)
    {
      orderItemId: "OI-014-1",
      originItemId: "ORIG-014-1",
      sku: "12001154",
      productCode: "12001154",
      productName: "[N]PERFUME BALM CHAMO",
      upcCode: "8809123456014",
      thumbnailUrl: "",
      sequence: 1,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 0,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 45000,
      subTotal: 45000,
      products: [],
      components: [
        {
          sku: "32001154",
          productCode: "32001154",
          productName: "[N]PERFUME BALM BOX",
          category: "Packaging",
          price: 0,
          quantity: 1,
          shipmentQuantity: 1,
          canceledQuantity: 0,
          returnedQuantity: 0,
          reshippedQuantity: 0,
        },
      ],
    },
    // 주문 제품 2 + 제품당 PACKAGE(하위 "└" row, 0원 → Category = PACKAGE)
    {
      orderItemId: "OI-014-2",
      originItemId: "ORIG-014-2",
      sku: "12001160",
      productCode: "12001160",
      productName: "[N]PERFUME BALM CEDAR",
      upcCode: "8809123456017",
      thumbnailUrl: "",
      sequence: 2,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 0,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 45000,
      subTotal: 45000,
      products: [],
      components: [
        {
          sku: "32001154",
          productCode: "32001154",
          productName: "[N]PERFUME BALM BOX",
          category: "Packaging",
          price: 0,
          quantity: 1,
          shipmentQuantity: 1,
          canceledQuantity: 0,
          returnedQuantity: 0,
          reshippedQuantity: 0,
        },
      ],
    },
    // 주문당 GWP
    {
      orderItemId: "OI-014-3",
      originItemId: "ORIG-014-3",
      sku: "12002509",
      productCode: "12002509",
      productName: "HAIR PERFUME SUMMER TAILS_2ML",
      upcCode: "8809123456015",
      thumbnailUrl: "",
      sequence: 3,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 0,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 0,
      subTotal: 0,
      products: [],
      components: [],
      isGwp: true,
    },
    // 주문당 증정 (0원이지만 향수 제품이므로 category를 PERFUME으로 명시)
    {
      orderItemId: "OI-014-4",
      originItemId: "ORIG-014-4",
      sku: "32002519",
      productCode: "32002519",
      productName: "HAIR PERFUME 80ML RIBBON",
      upcCode: "8809123456016",
      thumbnailUrl: "",
      sequence: 4,
      orderedQuantity: 1,
      shipmentQuantity: 1,
      shippedQuantity: 0,
      canceledQuantity: 0,
      returnedQuantity: 0,
      reshippedQuantity: 0,
      allocateQuantity: 1,
      price: 0,
      subTotal: 0,
      products: [],
      components: [],
      category: "PERFUME",
    },
  ],
  payments: [
    {
      currency: "KRW",
      method: "CREDIT_CARD",
      paidAmount: 90000,
      paidAt: yesterday,
      shippingFee: 0,
      taxAmount: 8182,
      dutyAmount: 0,
      transactionNo: "TXN-20250201-014",
    },
  ],
  shipments: [
    {
      id: "SHP-014",
      shipmentNo: "SHIP-20250201-014",
      wmsNo: "WMS-014",
      status: { name: "PICKING_REQUESTED", description: "Picking Requested" },
      event: "PICK_REQUEST",
      shippedAt: null,
      updatedAt: now,
      trackingUrl: "",
      cancelReason: "",
      recipient: {
        fullName: "Sora Kim",
        firstName: "Sora",
        lastName: "Kim",
        phone: "10-5555-0114",
        phoneCountryNo: "82",
        deliveryMessage: "부재 시 경비실에 맡겨주세요",
        address: {
          line1: "강남대로 123",
          line2: "5층",
          city: "서울",
          state: "서울특별시",
          postalCode: "06134",
          countryType: "KR",
        },
      },
      delivery: {
        carrierCode: "CJ",
        trackingNo: "600123456014",
        deliveryType: "STANDARD",
      },
      deliveries: [
        {
          trackingNo: "600123456014",
          trackingUrl: "https://www.cjlogistics.com/ko/tool/parcel/tracking",
        },
      ],
      items: [
        // 주문 제품 1 + 제품당 PACKAGE(하위 "└" row)
        {
          shipmentItemId: "SI-014-1",
          orderItemId: "OI-014-1",
          originItemId: "ORIG-014-1",
          sku: "12001154",
          productCode: "12001154",
          productName: "[N]PERFUME BALM CHAMO",
          thumbnailUrl: "",
          sequence: 1,
          shipmentQuantity: 1,
          shippedQuantity: 0,
          canceledQuantity: 0,
          products: [],
          components: [
            {
              sku: "32001154",
              productCode: "32001154",
              productName: "[N]PERFUME BALM BOX",
              category: "Packaging",
              price: 0,
              quantity: 1,
            },
          ],
        },
        // 주문 제품 2 + 제품당 PACKAGE(하위 "└" row)
        {
          shipmentItemId: "SI-014-2",
          orderItemId: "OI-014-2",
          originItemId: "ORIG-014-2",
          sku: "12001160",
          productCode: "12001160",
          productName: "[N]PERFUME BALM CEDAR",
          thumbnailUrl: "",
          sequence: 2,
          shipmentQuantity: 1,
          shippedQuantity: 0,
          canceledQuantity: 0,
          products: [],
          components: [
            {
              sku: "32001154",
              productCode: "32001154",
              productName: "[N]PERFUME BALM BOX",
              category: "Packaging",
              price: 0,
              quantity: 1,
            },
          ],
        },
        // 주문당 GWP
        {
          shipmentItemId: "SI-014-3",
          orderItemId: "OI-014-3",
          originItemId: "ORIG-014-3",
          sku: "12002509",
          productCode: "12002509",
          productName: "HAIR PERFUME SUMMER TAILS_2ML",
          thumbnailUrl: "",
          sequence: 3,
          shipmentQuantity: 1,
          shippedQuantity: 0,
          canceledQuantity: 0,
          products: [],
          components: [],
          isGwp: true,
        },
        // 주문당 증정 (category PERFUME 명시)
        {
          shipmentItemId: "SI-014-4",
          orderItemId: "OI-014-4",
          originItemId: "ORIG-014-4",
          sku: "32002519",
          productCode: "32002519",
          productName: "HAIR PERFUME 80ML RIBBON",
          thumbnailUrl: "",
          sequence: 4,
          shipmentQuantity: 1,
          shippedQuantity: 0,
          canceledQuantity: 0,
          products: [],
          components: [],
          category: "PERFUME",
        },
      ],
    },
  ],
  refundPayments: [],
};

// --- 프로모션(GWP) 적용 + Pending 주문 상세 ---
// Cancel Order 버튼은 Pending 상태에서만 노출 → GWP 행 비활성화 · 체크박스 툴팁 확인용
// - No.1 PERFUME SHELL X_CHAMO_15ML (2025) 주문 제품 + 같은 제품이 GWP 로 증정된 주문
// - 출고 전이므로 shipmentQuantity = 0, shipments 없음
const pendingGwpBaseItem = {
  originItemId: "ORIG-024-1",
  sku: "S12001790",
  productCode: "S12001790",
  productName: "PERFUME SHELL X_CHAMO_15ML (2025)",
  upcCode: "8809123456024",
  category: "PERFUME",
  thumbnailUrl: "",
  sequence: 1,
  orderedQuantity: 1,
  shipmentQuantity: 0,
  shippedQuantity: 0,
  canceledQuantity: 0,
  returnedQuantity: 0,
  reshippedQuantity: 0,
  allocateQuantity: 1,
  price: 18500,
  subTotal: 18500,
  products: [],
  components: [],
};
const mockPromotionPendingOrderDetail = {
  ...mockPromotionOrderDetail,
  orderId: "ORD-20250201-024",
  originOrderNo: "NF-2025020124",
  purchaseNo: "PUR-024",
  status: { name: "PENDING", description: "Pending" },
  shipments: [],
  items: [
    // 주문 제품
    { ...pendingGwpBaseItem, orderItemId: "OI-024-1" },
    // 같은 제품 GWP 증정 (Category = GWP → Cancel Order 시 선택 불가)
    {
      ...pendingGwpBaseItem,
      orderItemId: "OI-024-2",
      originItemId: "ORIG-024-2",
      sequence: 2,
      isGwp: true,
      // GWP 는 항상 0원
      price: 0,
      subTotal: 0,
    },
  ],
  payments: [
    {
      ...mockPromotionOrderDetail.payments[0],
      paidAmount: 18500,
      taxAmount: 1682,
      transactionNo: "TXN-20250201-024",
    },
  ],
};

// --- Return Detail Mock (ReturnDetailResponse[]) ---
const mockReturnDetail = [
  // GM US INTELLIGENT EYEWEAR 반품 (ORD-20250201-028) — 출고된 IE 01 x2 를 반품 2건으로 나눠 반품
  // RTN-028 (Refunded): IE 01 1개 + 선글라스 → IE 시리얼 1개 노출, 선글라스는 시리얼 대상 아님
  // RTN-028-2 (Received): IE 01 1개 → Refunded 전이라 "Available after Refunded"
  {
    returnId: "RTN-028",
    returnNo: "RTN-NO-20250201-028",
    claimId: "CLM-RTN-028",
    orderId: "ORD-20250201-028",
    originOrderNo: "GM-2025020128",
    status: { name: "REFUNDED", description: "Refunded" },
    claimFault: "CUSTOMER",
    claimReason: "Changed my mind",
    returnMethod: "DELIVERY",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "olivia.bennett@example.com",
    createdAt: yesterday,
    updatedAt: now,
    recipient: {
      fullName: "Olivia Bennett",
      firstName: "Olivia",
      lastName: "Bennett",
      phone: "555-0123",
      phoneCountryNo: "+1",
      address: {
        line1: "123 Main Street",
        line2: "Apt 4B",
        city: "New York",
        state: "NY",
        postalCode: "10001",
        countryType: "US",
      },
    },
    delivery: {
      carrierCode: "UPS",
      trackingNo: "1Z999AA10123450280",
      deliveryType: "RETURN",
    },
    trackingUrl: "https://www.ups.com/track?tracknum=1Z999AA10123450280",
    items: [
      {
        productCode: "11009001",
        productName: "GM X GOOGLE SMART GLASSES 01",
        sku: "S11009001",
        category: "INTELLIGENT EYEWEAR",
        serialNumbers: ["GIE1A2K0910282"],
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123459001",
        gradeSummaries: {},
      },
      {
        productCode: "11003422",
        productName: "GM Sunglasses",
        sku: "S11003422",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456003",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-028-1",
        orderItemId: "OI-028-1",
        sku: "S11009001",
        productCode: "11009001",
        productName: "GM X GOOGLE SMART GLASSES 01",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [],
      },
      {
        id: "CI-RTN-028-2",
        orderItemId: "OI-028-3",
        sku: "S11003422",
        productCode: "11003422",
        productName: "GM Sunglasses",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [],
      },
    ],
  },
  // RTN-028-2 (Received) — 시리얼 대기 상태 확인용
  {
    returnId: "RTN-028-2",
    returnNo: "RTN-NO-20250201-028-2",
    claimId: "CLM-RTN-028-2",
    orderId: "ORD-20250201-028",
    originOrderNo: "GM-2025020128",
    status: { name: "RECEIVED", description: "Received" },
    claimFault: "CUSTOMER",
    claimReason: "Changed my mind",
    returnMethod: "DELIVERY",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "olivia.bennett@example.com",
    createdAt: yesterday,
    updatedAt: now,
    recipient: {
      fullName: "Olivia Bennett",
      firstName: "Olivia",
      lastName: "Bennett",
      phone: "555-0123",
      phoneCountryNo: "+1",
      address: {
        line1: "123 Main Street",
        line2: "Apt 4B",
        city: "New York",
        state: "NY",
        postalCode: "10001",
        countryType: "US",
      },
    },
    delivery: {
      carrierCode: "UPS",
      trackingNo: "1Z999AA10123450281",
      deliveryType: "RETURN",
    },
    trackingUrl: "https://www.ups.com/track?tracknum=1Z999AA10123450281",
    items: [
      {
        productCode: "11009001",
        productName: "GM X GOOGLE SMART GLASSES 01",
        sku: "S11009001",
        category: "INTELLIGENT EYEWEAR",
        serialNumbers: ["GIE1A2K0910281"],
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123459001",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-028-2-1",
        orderItemId: "OI-028-1",
        sku: "S11009001",
        productCode: "11009001",
        productName: "GM X GOOGLE SMART GLASSES 01",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [],
      },
    ],
  },
  {
    returnId: "RTN-001",
    returnNo: "RTN-NO-20250201-001",
    claimId: "CLM-RTN-001",
    orderId: "ORD-20250201-001",
    originOrderNo: "NF-2025020101",
    status: { name: "PENDING", description: "Pending" },
    claimFault: "CUSTOMER",
    claimReason: "Size does not fit",
    returnMethod: "DELIVERY",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "john.doe@example.com",
    createdAt: yesterday,
    updatedAt: now,
    recipient: {
      fullName: "John Doe",
      firstName: "John",
      lastName: "Doe",
      phone: "555-0101",
      phoneCountryNo: "+1",
      address: {
        line1: "123 Main Street",
        line2: "Apt 4B",
        city: "New York",
        state: "NY",
        postalCode: "10001",
        countryType: "US",
      },
    },
    delivery: {
      carrierCode: "UPS",
      trackingNo: "1Z999AA10123456790",
      deliveryType: "RETURN",
    },
    trackingUrl: "https://www.ups.com/track?tracknum=1Z999AA10123456790",
    items: [
      {
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        sku: "GM-KUK-001-BLK",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-001",
        orderItemId: "OI-001",
        sku: "GM-KUK-001-BLK",
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "GM-KUK-001-BLK",
            productCode: "SAP-GM-001",
            productName: "Jennie - Kuku 01 Black",
            category: "Eyewear",
            price: 320,
            quantity: 1,
          },
        ],
      },
    ],
  },
  {
    returnId: "RTN-002",
    returnNo: "RTN-NO-20250201-002",
    claimId: "CLM-RTN-002",
    orderId: "ORD-20250201-002",
    originOrderNo: "AT-2025020102",
    status: { name: "PICKUP_REQUESTED", description: "Pickup Requested" },
    claimFault: "OPERATION",
    claimReason: "Product defect",
    returnMethod: "IN_STORE",
    claimRequesterType: "CS_OPERATOR",
    claimCreatedBy: "jane.smith@example.com",
    createdAt: twoDaysAgo,
    updatedAt: yesterday,
    recipient: {
      fullName: "John Doe",
      firstName: "John",
      lastName: "Doe",
      phone: "555-0101",
      phoneCountryNo: "+1",
      address: {
        line1: "123 Main Street",
        line2: "Apt 4B",
        city: "New York",
        state: "NY",
        postalCode: "10001",
        countryType: "US",
      },
    },
    delivery: {
      carrierCode: "FEDEX",
      trackingNo: "794644790140",
      deliveryType: "RETURN",
    },
    trackingUrl: "https://www.fedex.com/fedextrack/?trknbr=794644790140",
    items: [
      {
        productCode: "SAP-AT-001",
        productName: "Lip Mousse - Rose",
        sku: "AT-LPM-001-RSE",
        quantity: 2,
        thumbnailUrl: "",
        upcCode: "8809123456003",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-002",
        orderItemId: "OI-002",
        sku: "AT-LPM-001-RSE",
        productCode: "SAP-AT-001",
        productName: "Lip Mousse - Rose",
        thumbnailUrl: "",
        quantity: 2,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "AT-LPM-001-RSE",
            productCode: "SAP-AT-001",
            productName: "Lip Mousse - Rose",
            category: "Beauty",
            price: 45,
            quantity: 2,
          },
        ],
      },
    ],
  },
  {
    returnId: "RTN-003",
    returnNo: "RTN-NO-20250201-003",
    claimId: "CLM-RTN-003",
    orderId: "ORD-20250201-004",
    originOrderNo: "NF-2025020104",
    status: { name: "PICKUP_ONGOING", description: "Pickup Ongoing" },
    claimFault: "CUSTOMER",
    claimReason: "Changed my mind",
    returnMethod: "DELIVERY",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "sarah.lee@example.com",
    createdAt: twoDaysAgo,
    updatedAt: yesterday,
    recipient: {
      fullName: "John Doe",
      firstName: "John",
      lastName: "Doe",
      phone: "555-0101",
      phoneCountryNo: "1",
      address: {
        line1: "123 Main Street",
        line2: "Apt 4B",
        city: "New York",
        state: "NY",
        postalCode: "10001",
        countryType: "US",
      },
    },
    delivery: {
      carrierCode: "FEDEX",
      trackingNo: "794644790145",
      deliveryType: "RETURN",
    },
    trackingUrl: "https://www.fedex.com/fedextrack/?trknbr=794644790145",
    items: [
      {
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        sku: "GM-KUK-001-BLK",
        quantity: 3,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: {},
      },
      {
        productCode: "SAP-AT-001",
        productName: "Lip Mousse - Rose",
        sku: "AT-LPM-001-RSE",
        quantity: 2,
        thumbnailUrl: "",
        upcCode: "8809123456003",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-003-A",
        orderItemId: "OI-001",
        sku: "GM-KUK-001-BLK",
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        thumbnailUrl: "",
        quantity: 3,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "GM-KUK-001-BLK",
            productCode: "SAP-GM-001",
            productName: "Jennie - Kuku 01 Black",
            category: "Eyewear",
            price: 320,
            quantity: 3,
          },
        ],
      },
      {
        id: "CI-RTN-003-B",
        orderItemId: "OI-002",
        sku: "AT-LPM-001-RSE",
        productCode: "SAP-AT-001",
        productName: "Lip Mousse - Rose",
        thumbnailUrl: "",
        quantity: 2,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "AT-LPM-001-RSE",
            productCode: "SAP-AT-001",
            productName: "Lip Mousse - Rose",
            category: "Beauty",
            price: 45,
            quantity: 2,
          },
        ],
      },
    ],
  },
  {
    returnId: "RTN-004",
    returnNo: "RTN-NO-20250201-004",
    claimId: "CLM-RTN-004",
    orderId: "ORD-20250201-008",
    originOrderNo: "GM-2025020108",
    status: { name: "RECEIVED", description: "Received" },
    claimFault: "OPERATION",
    claimReason: "Received wrong item",
    returnMethod: "Return with Pickup",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "lisa.jung@example.com",
    createdAt: threeDaysAgo,
    updatedAt: yesterday,
    recipient: {
      fullName: "Lisa Jung",
      firstName: "Lisa",
      lastName: "Jung",
      phone: "555-0108",
      phoneCountryNo: "+1",
      address: {
        line1: "456 Oak Avenue",
        line2: "",
        city: "Toronto",
        state: "ON",
        postalCode: "M5V 2H1",
        countryType: "CA",
      },
    },
    delivery: {
      carrierCode: "CANADA_POST",
      trackingNo: "1Z999AA10123456792",
      deliveryType: "RETURN",
    },
    trackingUrl:
      "https://www.canadapost-postescanada.ca/track-reperer/en#/details/1Z999AA10123456792",
    items: [
      {
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        sku: "GM-KUK-001-BLK",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-004",
        orderItemId: "OI-001",
        sku: "GM-KUK-001-BLK",
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "GM-KUK-001-BLK",
            productCode: "SAP-GM-001",
            productName: "Jennie - Kuku 01 Black",
            category: "Eyewear",
            price: 320,
            quantity: 1,
          },
        ],
      },
    ],
  },
  {
    returnId: "RTN-005",
    returnNo: "RTN-NO-20250201-005",
    claimId: "CLM-RTN-005",
    orderId: "ORD-20250201-005",
    originOrderNo: "GM-2025020105",
    status: { name: "PICKUP_REQUESTED", description: "Pickup Requested" },
    claimFault: "CUSTOMER",
    claimReason: "Color mismatch",
    returnMethod: "FORCE REFUND",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "mike.park@example.com",
    createdAt: threeDaysAgo,
    updatedAt: yesterday,
    recipient: {
      fullName: "Mike Park",
      firstName: "Mike",
      lastName: "Park",
      phone: "555-0105",
      phoneCountryNo: "+1",
      address: {
        line1: "789 Maple Street",
        line2: "",
        city: "Vancouver",
        state: "BC",
        postalCode: "V6B 4N9",
        countryType: "CA",
      },
    },
    delivery: {
      carrierCode: "CANADA_POST",
      trackingNo: "1Z999AA10123456793",
      deliveryType: "RETURN",
    },
    trackingUrl:
      "https://www.canadapost-postescanada.ca/track-reperer/en#/details/1Z999AA10123456793",
    items: [
      {
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        sku: "GM-KUK-001-BLK",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-005",
        orderItemId: "OI-001",
        sku: "GM-KUK-001-BLK",
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "GM-KUK-001-BLK",
            productCode: "SAP-GM-001",
            productName: "Jennie - Kuku 01 Black",
            category: "Eyewear",
            price: 320,
            quantity: 1,
          },
        ],
      },
    ],
  },
  {
    returnId: "RTN-008",
    returnNo: "RTN-NO-20250201-008",
    claimId: "CLM-RTN-008",
    orderId: "ORD-20250201-005",
    originOrderNo: "GM-2025020105",
    status: { name: "PICKUP_ONGOING", description: "Pickup Ongoing" },
    claimFault: "CUSTOMER",
    claimReason: "Changed mind",
    returnMethod: "Parcel",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "mike.park@example.com",
    createdAt: twoDaysAgo,
    updatedAt: now,
    recipient: {
      fullName: "Mike Park",
      firstName: "Mike",
      lastName: "Park",
      phone: "555-0105",
      phoneCountryNo: "+1",
      address: {
        line1: "789 Maple Street",
        line2: "",
        city: "Vancouver",
        state: "BC",
        postalCode: "V6B 4N9",
        countryType: "CA",
      },
    },
    delivery: {
      carrierCode: "CANADA_POST",
      trackingNo: "1Z999AA10123456799",
      deliveryType: "RETURN",
    },
    trackingUrl:
      "https://www.canadapost-postescanada.ca/track-reperer/en#/details/1Z999AA10123456799",
    items: [
      {
        productCode: "SAP-GM-002",
        productName: "Jennie - Kuku 02",
        sku: "GM-KUK-002-WHT",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456002",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-008",
        orderItemId: "OI-002",
        sku: "GM-KUK-002-WHT",
        productCode: "SAP-GM-002",
        productName: "Jennie - Kuku 02",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "GM-KUK-002-WHT",
            productCode: "SAP-GM-002",
            productName: "Jennie - Kuku 02 White",
            category: "Eyewear",
            price: 320,
            quantity: 1,
          },
        ],
      },
    ],
  },
  {
    returnId: "RTN-007",
    returnNo: "RTN-NO-20250201-007",
    claimId: "CLM-RTN-007",
    orderId: "ORD-20250201-007",
    originOrderNo: "NF-2025020107",
    status: { name: "REFUNDED", description: "Refunded" },
    claimFault: "OPERATION",
    claimReason: "Wrong item received",
    returnMethod: "Force Refund without Pickup",
    claimRequesterType: "OMS_ADMIN",
    claimCreatedBy: "ops.admin@example.com",
    createdAt: threeDaysAgo,
    updatedAt: now,
    recipient: {
      fullName: "David Wang",
      firstName: "David",
      lastName: "Wang",
      phone: "555-0107",
      phoneCountryNo: "+1",
      address: {
        line1: "321 Pine Street",
        line2: "",
        city: "Los Angeles",
        state: "CA",
        postalCode: "90001",
        countryType: "US",
      },
    },
    delivery: {
      carrierCode: "",
      trackingNo: "",
      deliveryType: "RETURN",
    },
    trackingUrl: "",
    items: [
      {
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        sku: "GM-KUK-001-BLK",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-007",
        orderItemId: "OI-001",
        sku: "GM-KUK-001-BLK",
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "GM-KUK-001-BLK",
            productCode: "SAP-GM-001",
            productName: "Jennie - Kuku 01 Black",
            category: "Eyewear",
            price: 320,
            quantity: 1,
          },
        ],
      },
    ],
  },
  {
    returnId: "RTN-025",
    returnNo: "RTN-NO-20250201-025",
    claimId: "CLM-RTN-025",
    orderId: "ORD-20250201-025",
    originOrderNo: "NF-2025020125",
    status: { name: "REFUNDED", description: "Refunded" },
    claimFault: "CUSTOMER",
    claimReason: "Changed my mind",
    returnMethod: "Return with Pickup",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "cs.manager@example.com",
    createdAt: twoDaysAgo,
    updatedAt: now,
    // 반품/교환 배송비 및 납부 경로
    shippingFee: {
      amount: 5000,
      currency: "KRW",
      paymentRoute: "ADDITIONAL_PAYMENT",
      method: "CREDIT_CARD",
      transactionNo: "AP-20250201-025",
      paidAt: yesterday,
      paymentStatus: "PAID",
    },
    // 반품 상품 환불 정보
    refund: {
      productAmount: 620000,
      currency: "KRW",
      method: "NAVER_PAY",
      transactionNo: "01a0320c-c5a5-16b4-57d6-80a3ed24f925",
      refundedAt: now,
      status: "REFUNDED",
    },
    recipient: {
      fullName: "Minji Han",
      firstName: "Minji",
      lastName: "Han",
      phone: "10-5555-0125",
      phoneCountryNo: "+82",
      address: {
        line1: "17, Seongsui-ro 7-gil",
        line2: "3F",
        city: "Seongdong-gu",
        state: "Seoul",
        postalCode: "04780",
        countryType: "KR",
      },
    },
    delivery: {
      carrierCode: "CJ",
      trackingNo: "600123456025",
      deliveryType: "RETURN",
    },
    trackingUrl: "",
    items: [
      {
        productCode: "00000041",
        productName: "웨이브 스푼&포크 듀오 세트",
        sku: "B00000041",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-025",
        orderItemId: "OI-001",
        sku: "B00000041",
        productCode: "00000041",
        productName: "웨이브 스푼&포크 듀오 세트",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [],
      },
    ],
  },
  {
    returnId: "RTN-026",
    returnNo: "RTN-NO-20250201-026",
    claimId: "CLM-RTN-026",
    orderId: "ORD-20250201-026",
    originOrderNo: "NF-2025020126",
    status: { name: "PICKUP_REQUESTED", description: "Pickup Requested" },
    claimFault: "CUSTOMER",
    claimReason: "Changed my mind",
    returnMethod: "Return with Pickup",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "cs.manager@example.com",
    createdAt: yesterday,
    updatedAt: now,
    // 반품/교환 배송비 및 납부 경로
    shippingFee: {
      amount: 5000,
      currency: "KRW",
      paymentRoute: "ADDITIONAL_PAYMENT",
      method: "CREDIT_CARD",
      transactionNo: "AP-20250201-026",
      paidAt: yesterday,
      paymentStatus: "PAID",
    },
    // 반품 상품 환불 정보 — 확정 전이므로 예정 금액
    refund: {
      productAmount: 620000,
      currency: "KRW",
      method: "NAVER_PAY",
      transactionNo: "01a0320c-c5a5-16b4-57d6-80a3ed24f926",
      status: "EXPECTED",
    },
    recipient: {
      fullName: "Doyun Lee",
      firstName: "Doyun",
      lastName: "Lee",
      phone: "10-5555-0126",
      phoneCountryNo: "+82",
      address: {
        line1: "17, Seongsui-ro 7-gil",
        line2: "3F",
        city: "Seongdong-gu",
        state: "Seoul",
        postalCode: "04780",
        countryType: "KR",
      },
    },
    delivery: {
      carrierCode: "CJ",
      trackingNo: "600123456026",
      deliveryType: "RETURN",
    },
    trackingUrl: "",
    items: [
      {
        productCode: "00000041",
        productName: "웨이브 스푼&포크 듀오 세트",
        sku: "B00000041",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-026",
        orderItemId: "OI-001",
        sku: "B00000041",
        productCode: "00000041",
        productName: "웨이브 스푼&포크 듀오 세트",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [],
      },
    ],
  },
  {
    returnId: "RTN-027",
    returnNo: "RTN-NO-20250201-027",
    claimId: "CLM-RTN-027",
    orderId: "ORD-20250201-027",
    originOrderNo: "NF-2025020127",
    status: { name: "REFUNDED", description: "Refunded" },
    claimFault: "CUSTOMER",
    claimReason: "Changed my mind",
    returnMethod: "Return with Pickup",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "cs.manager@example.com",
    createdAt: twoDaysAgo,
    updatedAt: now,
    // 반품/교환 배송비 및 납부 경로
    shippingFee: {
      amount: 5000,
      currency: "KRW",
      paymentRoute: "DEDUCT_FROM_REFUND",
      paymentStatus: "PAID",
    },
    // 반품 상품 환불 정보
    refund: {
      productAmount: 620000,
      currency: "KRW",
      method: "NAVER_PAY",
      transactionNo: "01a0320c-c5a5-16b4-57d6-80a3ed24f927",
      refundedAt: now,
      status: "REFUNDED",
    },
    recipient: {
      fullName: "Seoyeon Choi",
      firstName: "Seoyeon",
      lastName: "Choi",
      phone: "10-5555-0127",
      phoneCountryNo: "+82",
      address: {
        line1: "17, Seongsui-ro 7-gil",
        line2: "3F",
        city: "Seongdong-gu",
        state: "Seoul",
        postalCode: "04780",
        countryType: "KR",
      },
    },
    delivery: {
      carrierCode: "CJ",
      trackingNo: "600123456027",
      deliveryType: "RETURN",
    },
    trackingUrl: "",
    items: [
      {
        productCode: "00000041",
        productName: "웨이브 스푼&포크 듀오 세트",
        sku: "B00000041",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-RTN-027",
        orderItemId: "OI-001",
        sku: "B00000041",
        productCode: "00000041",
        productName: "웨이브 스푼&포크 듀오 세트",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [],
      },
    ],
  },
];

// --- Exchange Detail Mock (ExchangeDetailResponse[]) ---
const mockExchangeDetail = [
  {
    exchangeId: "EXC-001",
    exchangeNo: "EXC-NO-20250201-001",
    claimId: "CLM-EXC-001",
    orderId: "ORD-20250201-001",
    originOrderNo: "NF-2025020101",
    wmsNo: "WMS-EXC-001",
    status: { name: "PENDING", description: "Pending" },
    claimFault: "CUSTOMER",
    claimReason: "Wrong color received",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "john.doe@example.com",
    createdAt: yesterday,
    updatedAt: now,
    pickupRecipient: {
      fullName: "John Doe",
      firstName: "John",
      lastName: "Doe",
      phone: "555-0101",
      phoneCountryNo: "+1",
      address: {
        line1: "123 Main Street",
        line2: "Apt 4B",
        city: "New York",
        state: "NY",
        postalCode: "10001",
        countryType: "US",
      },
    },
    shipmentRecipient: {
      fullName: "John Doe",
      firstName: "John",
      lastName: "Doe",
      phone: "555-0101",
      phoneCountryNo: "+1",
      address: {
        line1: "123 Main Street",
        line2: "Apt 4B",
        city: "New York",
        state: "NY",
        postalCode: "10001",
        countryType: "US",
      },
    },
    pickupDelivery: {
      carrierCode: "UPS",
      trackingNo: "1Z999AA10123456795",
      deliveryType: "RETURN",
    },
    pickupTrackingUrl: "https://www.ups.com/track?tracknum=1Z999AA10123456795",
    items: [
      {
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        sku: "GM-KUK-001-BLK",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-EXC-001",
        orderItemId: "OI-001",
        sku: "GM-KUK-001-BLK",
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "GM-KUK-001-BLK",
            productCode: "SAP-GM-001",
            productName: "Jennie - Kuku 01 Black",
            category: "Eyewear",
            price: 320,
            quantity: 1,
          },
        ],
      },
    ],
    shipments: [
      {
        shipmentId: "ESHIP-001",
        shipmentNo: "ESHIP-NO-20250201-001",
        wmsNo: "WMS-ESHIP-001",
        status: { name: "SHIPPED", description: "Shipped" },
        shippedAt: now,
        delivery: {
          carrierCode: "UPS",
          trackingNo: "1Z999AA10123456796",
          deliveryType: "STANDARD",
        },
        deliveries: [
          {
            trackingNo: "1Z999AA10123456796",
            trackingUrl:
              "https://www.ups.com/track?tracknum=1Z999AA10123456796",
          },
        ],
      },
    ],
  },
  {
    exchangeId: "EXC-002",
    exchangeNo: "EXC-NO-20250201-002",
    claimId: "CLM-EXC-002",
    orderId: "ORD-20250201-003",
    originOrderNo: "GM-2025020103",
    wmsNo: "WMS-EXC-002",
    status: { name: "PICKUP_REQUESTED", description: "Pickup Requested" },
    claimFault: "OPERATION",
    claimReason: "Product defect - lens scratched",
    claimRequesterType: "OMS_ADMIN",
    claimCreatedBy: "admin@systemiic.com",
    createdAt: twoDaysAgo,
    updatedAt: yesterday,
    pickupRecipient: {
      fullName: "John Doe",
      firstName: "John",
      lastName: "Doe",
      phone: "555-0101",
      phoneCountryNo: "+1",
      address: {
        line1: "123 Main Street",
        line2: "Apt 4B",
        city: "New York",
        state: "NY",
        postalCode: "10001",
        countryType: "US",
      },
    },
    shipmentRecipient: {
      fullName: "John Doe",
      firstName: "John",
      lastName: "Doe",
      phone: "555-0101",
      phoneCountryNo: "+1",
      address: {
        line1: "123 Main Street",
        line2: "Apt 4B",
        city: "New York",
        state: "NY",
        postalCode: "10001",
        countryType: "US",
      },
    },
    pickupDelivery: {
      carrierCode: "FEDEX",
      trackingNo: "794644790150",
      deliveryType: "RETURN",
    },
    pickupTrackingUrl: "https://www.fedex.com/fedextrack/?trknbr=794644790150",
    items: [
      {
        productCode: "SAP-AT-001",
        productName: "Lip Mousse - Rose",
        sku: "AT-LPM-001-RSE",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456003",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-EXC-002",
        orderItemId: "OI-002",
        sku: "AT-LPM-001-RSE",
        productCode: "SAP-AT-001",
        productName: "Lip Mousse - Rose",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "AT-LPM-001-RSE",
            productCode: "SAP-AT-001",
            productName: "Lip Mousse - Rose",
            category: "Beauty",
            price: 45,
            quantity: 1,
          },
        ],
      },
    ],
    shipments: [],
  },
  {
    exchangeId: "EXC-003",
    exchangeNo: "EXC-NO-20250201-003",
    claimId: "CLM-EXC-003",
    orderId: "ORD-20250201-007",
    originOrderNo: "NF-2025020107",
    wmsNo: "WMS-EXC-003",
    status: { name: "RECEIVED", description: "Received" },
    claimFault: "CUSTOMER",
    claimReason: "Wrong size ordered",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "david.wang@example.com",
    createdAt: twoDaysAgo,
    updatedAt: yesterday,
    pickupRecipient: {
      fullName: "David Wang",
      firstName: "David",
      lastName: "Wang",
      phone: "555-0107",
      phoneCountryNo: "+1",
      address: {
        line1: "789 Pine Road",
        line2: "",
        city: "Los Angeles",
        state: "CA",
        postalCode: "90001",
        countryType: "US",
      },
    },
    shipmentRecipient: {
      fullName: "David Wang",
      firstName: "David",
      lastName: "Wang",
      phone: "555-0107",
      phoneCountryNo: "+1",
      address: {
        line1: "789 Pine Road",
        line2: "",
        city: "Los Angeles",
        state: "CA",
        postalCode: "90001",
        countryType: "US",
      },
    },
    pickupDelivery: {
      carrierCode: "UPS",
      trackingNo: "1Z999AA10123456800",
      deliveryType: "RETURN",
    },
    pickupTrackingUrl: "https://www.ups.com/track?tracknum=1Z999AA10123456800",
    items: [
      {
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        sku: "GM-KUK-001-BLK",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-EXC-003",
        orderItemId: "OI-001",
        sku: "GM-KUK-001-BLK",
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "GM-KUK-001-BLK",
            productCode: "SAP-GM-001",
            productName: "Jennie - Kuku 01 Black",
            category: "Eyewear",
            price: 320,
            quantity: 1,
          },
        ],
      },
    ],
    shipments: [],
  },
  {
    exchangeId: "EXC-004",
    exchangeNo: "EXC-NO-20250201-004",
    claimId: "CLM-EXC-004",
    orderId: "ORD-20250201-004",
    originOrderNo: "NF-2025020104",
    wmsNo: "WMS-EXC-004",
    status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
    claimFault: "OPERATION",
    claimReason: "Color mismatch",
    claimRequesterType: "CS_OPERATOR",
    claimCreatedBy: "cs.operator@systemiic.com",
    createdAt: threeDaysAgo,
    updatedAt: yesterday,
    pickupRecipient: {
      fullName: "Sarah Lee",
      firstName: "Sarah",
      lastName: "Lee",
      phone: "555-0104",
      phoneCountryNo: "+1",
      address: {
        line1: "321 Elm Street",
        line2: "Suite 100",
        city: "San Francisco",
        state: "CA",
        postalCode: "94102",
        countryType: "US",
      },
    },
    shipmentRecipient: {
      fullName: "Sarah Lee",
      firstName: "Sarah",
      lastName: "Lee",
      phone: "555-0104",
      phoneCountryNo: "+1",
      address: {
        line1: "321 Elm Street",
        line2: "Suite 100",
        city: "San Francisco",
        state: "CA",
        postalCode: "94102",
        countryType: "US",
      },
    },
    pickupDelivery: {
      carrierCode: "FEDEX",
      trackingNo: "794644790160",
      deliveryType: "RETURN",
    },
    pickupTrackingUrl: "https://www.fedex.com/fedextrack/?trknbr=794644790160",
    items: [
      {
        productCode: "SAP-AT-001",
        productName: "Lip Mousse - Rose",
        sku: "AT-LPM-001-RSE",
        quantity: 2,
        thumbnailUrl: "",
        upcCode: "8809123456003",
        gradeSummaries: {},
      },
    ],
    claimItems: [
      {
        id: "CI-EXC-004",
        orderItemId: "OI-002",
        sku: "AT-LPM-001-RSE",
        productCode: "SAP-AT-001",
        productName: "Lip Mousse - Rose",
        thumbnailUrl: "",
        quantity: 2,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "AT-LPM-001-RSE",
            productCode: "SAP-AT-001",
            productName: "Lip Mousse - Rose",
            category: "Beauty",
            price: 45,
            quantity: 2,
          },
        ],
      },
    ],
    shipments: [
      {
        id: "ESHIP-002",
        shipmentNo: "ESHIP-NO-002",
        wmsNo: "WMS-ESHIP-002",
        status: { name: "PICKING_REQUESTED", description: "Picking Requested" },
        event: "EXCHANGE_SHIP",
        shippedAt: "",
        updatedAt: yesterday,
        trackingUrl: "",
        cancelReason: "",
        recipient: {
          fullName: "Sarah Lee",
          firstName: "Sarah",
          lastName: "Lee",
          phone: "555-0104",
          phoneCountryNo: "+1",
          address: {
            line1: "321 Elm Street",
            line2: "Suite 100",
            city: "San Francisco",
            state: "CA",
            postalCode: "94102",
            countryType: "US",
          },
        },
        delivery: {
          carrierCode: "FEDEX",
          trackingNo: "",
          deliveryType: "STANDARD",
        },
        deliveries: [],
        items: [
          {
            shipmentItemId: "ESI-004",
            orderItemId: "OI-002",
            originItemId: "ORIG-002",
            sku: "AT-LPM-001-RSE",
            productCode: "SAP-AT-001",
            productName: "Lip Mousse - Rose",
            thumbnailUrl: "",
            sequence: 1,
            shipmentQuantity: 2,
            shippedQuantity: 0,
            canceledQuantity: 0,
            components: [],
            products: [
              {
                sku: "AT-LPM-001-RSE",
                productCode: "SAP-AT-001",
                productName: "Lip Mousse - Rose",
                category: "Beauty",
                price: 45,
                quantity: 2,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    exchangeId: "EXC-005",
    exchangeNo: "EXC-NO-20250201-005",
    claimId: "CLM-EXC-005",
    orderId: "ORD-20250201-005",
    originOrderNo: "GM-2025020105",
    wmsNo: "WMS-EXC-005",
    status: { name: "PICKUP_REQUESTED", description: "Pickup Requested" },
    claimFault: "CUSTOMER",
    claimReason: "Frame does not fit",
    claimRequesterType: "CUSTOMER",
    claimCreatedBy: "mike.park@example.com",
    createdAt: threeDaysAgo,
    updatedAt: now,
    pickupRecipient: {
      fullName: "Mike Park",
      firstName: "Mike",
      lastName: "Park",
      phone: "555-0105",
      phoneCountryNo: "+1",
      address: {
        line1: "100 Queen Street",
        line2: "",
        city: "Toronto",
        state: "ON",
        postalCode: "M5V 3L9",
        countryType: "CA",
      },
    },
    shipmentRecipient: {
      fullName: "Mike Park",
      firstName: "Mike",
      lastName: "Park",
      phone: "555-0105",
      phoneCountryNo: "+1",
      address: {
        line1: "100 Queen Street",
        line2: "",
        city: "Toronto",
        state: "ON",
        postalCode: "M5V 3L9",
        countryType: "CA",
      },
    },
    pickupDelivery: {
      carrierCode: "CANADA_POST",
      trackingNo: "794644790170",
      deliveryType: "RETURN",
    },
    pickupTrackingUrl:
      "https://www.canadapost-postescanada.ca/track-reperer/en#/details/794644790170",
    items: [
      {
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        sku: "GM-KUK-001-BLK",
        quantity: 1,
        thumbnailUrl: "",
        upcCode: "8809123456001",
        gradeSummaries: { A: 1 },
      },
    ],
    claimItems: [
      {
        id: "CI-EXC-005",
        orderItemId: "OI-001",
        sku: "GM-KUK-001-BLK",
        productCode: "SAP-GM-001",
        productName: "Jennie - Kuku 01",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [
          {
            sku: "GM-KUK-001-BLK",
            productCode: "SAP-GM-001",
            productName: "Jennie - Kuku 01 Black",
            category: "Eyewear",
            price: 320,
            quantity: 1,
          },
        ],
      },
    ],
    shipments: [
      {
        id: "ESHIP-003",
        shipmentNo: "ESHIP-NO-003",
        wmsNo: "WMS-ESHIP-003",
        status: { name: "PICKING_REQUESTED", description: "Picking Requested" },
        event: "EXCHANGE_SHIP",
        shippedAt: yesterday,
        updatedAt: now,
        trackingUrl:
          "https://www.canadapost-postescanada.ca/track-reperer/en#/details/1Z999AA10123456810",
        cancelReason: "",
        recipient: {
          fullName: "Mike Park",
          firstName: "Mike",
          lastName: "Park",
          phone: "555-0105",
          phoneCountryNo: "+1",
          address: {
            line1: "100 Queen Street",
            line2: "",
            city: "Toronto",
            state: "ON",
            postalCode: "M5V 3L9",
            countryType: "CA",
          },
        },
        delivery: {
          carrierCode: "CANADA_POST",
          trackingNo: "1Z999AA10123456810",
          deliveryType: "STANDARD",
        },
        deliveries: [
          {
            trackingNo: "1Z999AA10123456810",
            trackingUrl:
              "https://www.canadapost-postescanada.ca/track-reperer/en#/details/1Z999AA10123456810",
          },
        ],
        items: [
          {
            shipmentItemId: "ESI-005",
            orderItemId: "OI-001",
            originItemId: "ORIG-001",
            sku: "GM-KUK-001-BLK",
            productCode: "SAP-GM-001",
            productName: "Jennie - Kuku 01",
            thumbnailUrl: "",
            sequence: 1,
            shipmentQuantity: 1,
            shippedQuantity: 1,
            canceledQuantity: 0,
            components: [],
            products: [
              {
                sku: "GM-KUK-001-BLK",
                productCode: "SAP-GM-001",
                productName: "Jennie - Kuku 01 Black",
                category: "Eyewear",
                price: 320,
                quantity: 1,
              },
            ],
          },
        ],
      },
    ],
  },
];

// --- Order History Mock (OrderHistoryResponse) ---
const ORDER_LOG_NO = "AT26060100DMT0BYWN";
const SHIPMENT_LOG_NO = "SH849086347827338973";

const mockOrderHistory = {
  orderHistories: [
    // 주문 단위 상태 (Pending → Collected → Shipment Requested)
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 1,
      status: { name: "PENDING", description: "Pending" },
      event: { name: "ORDER_RECEIVED", description: "Order Received" },
      updatedAt: "2026-06-01T09:40:03Z",
      sapResults: [],
    },
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 2,
      status: { name: "COLLECTED", description: "Collected" },
      event: { name: "PAYMENT_COLLECTED", description: "Payment Collected" },
      updatedAt: "2026-06-01T09:46:00Z",
      sapResults: [],
    },
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 3,
      status: { name: "COLLECTED", description: "Collected" },
      event: { name: "PAYMENT_COLLECTED", description: "Payment Collected" },
      updatedAt: "2026-06-01T09:46:00Z",
      sapResults: [],
    },
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 4,
      status: { name: "SHIPMENT_REQUESTED", description: "Shipment Requested" },
      event: {
        name: "SHIPMENT_REQUESTED",
        description: "Shipment Requested",
      },
      updatedAt: "2026-06-01T09:46:00Z",
      sapResults: [
        { result: "019 / Success", resultAt: "2026-06-01T09:46:00Z" },
      ],
    },
    // 배송 단위 상태 (Picking Requested → Picked → Packed → Shipped → Delivered)
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 1,
      status: { name: "COLLECTED", description: "Collected" },
      shipmentId: "SHP-001",
      shipmentNo: SHIPMENT_LOG_NO,
      shipmentStatus: {
        name: "PICKING_REQUESTED",
        description: "Picking Requested",
      },
      event: { name: "PICKING_REQUESTED", description: "Picking Requested" },
      updatedAt: "2026-06-01T09:46:00Z",
      sapResults: [],
    },
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 2,
      status: { name: "COLLECTED", description: "Collected" },
      shipmentId: "SHP-001",
      shipmentNo: SHIPMENT_LOG_NO,
      shipmentStatus: {
        name: "PICKING_REQUESTED",
        description: "Picking Requested",
      },
      event: { name: "PICKING_REQUESTED", description: "Picking Requested" },
      updatedAt: "2026-06-01T09:46:01Z",
      sapResults: [],
    },
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 3,
      status: { name: "COLLECTED", description: "Collected" },
      shipmentId: "SHP-001",
      shipmentNo: SHIPMENT_LOG_NO,
      shipmentStatus: { name: "PICKED", description: "Picked" },
      event: { name: "PICKED", description: "Picked" },
      updatedAt: "2026-06-01T10:49:16Z",
      sapResults: [],
    },
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 4,
      status: { name: "COLLECTED", description: "Collected" },
      shipmentId: "SHP-001",
      shipmentNo: SHIPMENT_LOG_NO,
      shipmentStatus: { name: "PACKED", description: "Packed" },
      event: { name: "PACKED", description: "Packed" },
      updatedAt: "2026-06-01T10:49:19Z",
      sapResults: [],
    },
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 5,
      status: { name: "COLLECTED", description: "Collected" },
      shipmentId: "SHP-001",
      shipmentNo: SHIPMENT_LOG_NO,
      shipmentStatus: { name: "SHIPPED", description: "Shipped" },
      event: { name: "SHIPPED", description: "Shipped" },
      updatedAt: "2026-06-01T10:49:29Z",
      sapResults: [
        { result: "020 / Success", resultAt: "2026-06-01T10:49:29Z" },
      ],
    },
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 6,
      status: { name: "COMPLETED", description: "Completed" },
      shipmentId: "SHP-001",
      shipmentNo: SHIPMENT_LOG_NO,
      shipmentStatus: { name: "DELIVERED", description: "Delivered" },
      event: { name: "DELIVERED", description: "Delivered" },
      updatedAt: "2026-06-05T14:19:57Z",
      sapResults: [
        { result: "020_1 / Success", resultAt: "2026-06-05T14:19:58Z" },
      ],
    },
    // 주문 완료
    {
      orderId: "ORD-20250201-001",
      originOrderNo: ORDER_LOG_NO,
      sequence: 5,
      status: { name: "COMPLETED", description: "Completed" },
      event: { name: "ORDER_COMPLETED", description: "Order Completed" },
      updatedAt: "2026-06-05T14:19:57Z",
      sapResults: [],
    },
  ],
  returnHistories: [
    {
      returnId: "RTN-001",
      returnNo: "RT850202572143697911",
      sequence: 1,
      status: { name: "PENDING", description: "Pending" },
      updatedAt: "2026-06-04T11:41:29Z",
      sapResults: [],
    },
    {
      returnId: "RTN-002",
      returnNo: "RT850601653664929061",
      sequence: 2,
      status: { name: "PENDING", description: "Pending" },
      updatedAt: "2026-06-05T14:07:17Z",
      sapResults: [],
    },
    {
      returnId: "RTN-002",
      returnNo: "RT850601653664929061",
      sequence: 3,
      status: { name: "CANCELED", description: "Canceled" },
      updatedAt: "2026-06-05T14:12:20Z",
      sapResults: [],
    },
  ],
  exchangeHistories: [],
};

// --- Reshipment Detail Mock (ReshipmentDetailResponse[]) ---
const mockReshipmentDetail = [
  {
    reshipmentId: "RS822337540130758356",
    reshipmentNo: "RS822337540130758356",
    claimId: "CLM-RS-001",
    originOrderNo: "2603180PT028YSDDPFY",
    status: { name: "PICKING_REQUESTED", description: "Picking Requested" },
    event: { name: "PICKING_REQUEST", description: "Picking Request" },
    claimFault: "OPERATION",
    claimReason: "Wrong item shipped",
    claimRequesterType: "OMS_ADMIN",
    claimCreatedBy: "monster37@gentlemonster.com",
    createdAt: yesterday,
    updatedAt: "2026-03-19T14:20:09",
    shippedAt: undefined,
    wmsNo: "WMS-RS-001",
    trackingUrl: undefined,
    recipient: {
      fullName: "kangheeyoung",
      firstName: "heeyoung",
      lastName: "kang",
      phone: "1122333444",
      phoneCountryNo: "+1",
      address: {
        line1: "1707 Ave, 1",
        line2: "",
        city: "Saskatoon",
        state: "Saskatchewan",
        postalCode: "S7K 1P7",
        countryType: "CA",
      },
    },
    delivery: {
      carrierCode: undefined,
      trackingNo: undefined,
      deliveryType: undefined,
    },
    deliveries: [],
    items: [
      {
        sku: "S11500340",
        productCode: "11500340",
        productName: "2025 PACKAGE SET(SUN)",
        quantity: 1,
        skuType: "PRODUCT",
        thumbnailUrl: "",
      },
    ],
    claimItems: [
      {
        id: "CI-RS-001",
        sku: "S11500340",
        productCode: "11500340",
        productName: "2025 PACKAGE SET(SUN)",
        quantity: 1,
        cancelQuantity: 0,
        thumbnailUrl: "",
      },
    ],
  },
];

// --- IE 교환 · 재출고 시리얼 확인용 (ORD-20250201-028) ---
const IE_02 = {
  productCode: "11009002",
  productName: "GM X GOOGLE SMART GLASSES 02",
  sku: "S11009002",
};
const IE_EXCHANGE_ITEM = (
  serialNumbers: string[],
  product: { productCode: string; productName: string; sku: string } = {
    productCode: "11009001",
    productName: "GM X GOOGLE SMART GLASSES 01",
    sku: "S11009001",
  },
) => ({
  ...product,
  category: "INTELLIGENT EYEWEAR",
  quantity: 1,
  thumbnailUrl: "",
  upcCode: "8809123459001",
  gradeSummaries: {},
  serialNumbers,
});
const IE_US_RECIPIENT = {
  fullName: "Olivia Bennett",
  firstName: "Olivia",
  lastName: "Bennett",
  phone: "555-0123",
  phoneCountryNo: "+1",
  address: {
    line1: "123 Main Street",
    line2: "Apt 4B",
    city: "New York",
    state: "NY",
    postalCode: "10001",
    countryType: "US",
  },
};
const makeIeExchange = (
  seq: number,
  status: { name: string; description: string },
  pickupSerial: string,
  shipments: unknown[],
  product?: { productCode: string; productName: string; sku: string },
  orderItemId = "OI-028-4",
) =>
  ({
    ...mockExchangeDetail[0],
    exchangeId: `EXC-028-${seq}`,
    exchangeNo: `EXC-NO-20250201-028-${seq}`,
    claimId: `CLM-EXC-028-${seq}`,
    orderId: "ORD-20250201-028",
    originOrderNo: "GM-2025020128",
    wmsNo: `WMS-EXC-028-${seq}`,
    status,
    claimFault: "OPERATION",
    claimReason: "Defective - device not powering on",
    claimRequesterType: "OMS_ADMIN",
    claimCreatedBy: "cs.agent@example.com",
    pickupRecipient: IE_US_RECIPIENT,
    shipmentRecipient: IE_US_RECIPIENT,
    items: [IE_EXCHANGE_ITEM([pickupSerial], product)],
    claimItems: [
      {
        id: `CI-EXC-028-${seq}`,
        orderItemId,
        sku: product?.sku ?? "S11009001",
        productCode: product?.productCode ?? "11009001",
        productName: product?.productName ?? "GM X GOOGLE SMART GLASSES 01",
        thumbnailUrl: "",
        quantity: 1,
        cancelQuantity: 0,
        components: [],
        products: [],
      },
    ],
    shipments,
  }) as unknown as (typeof mockExchangeDetail)[number];

mockExchangeDetail.push(
  makeIeExchange(
    1,
    { name: "EXCHANGED", description: "Exchanged" },
    "GIE1A2K0910283",
    [
      {
        shipmentId: "ESHIP-028-1",
        shipmentNo: "ESHIP-NO-20250201-028-1",
        wmsNo: "WMS-ESHIP-028-1",
        status: { name: "SHIPPED", description: "Shipped" },
        event: { name: "SHIPPED", description: "Shipped" },
        shippedAt: now,
        updatedAt: now,
        delivery: {
          carrierCode: "UPS",
          trackingNo: "1Z999AA10123450283",
          deliveryType: "STANDARD",
        },
        deliveries: [
          {
            trackingNo: "1Z999AA10123450283",
            trackingUrl:
              "https://www.ups.com/track?tracknum=1Z999AA10123450283",
          },
        ],
        // 교환 출고(새 unit) 시리얼
        items: [IE_EXCHANGE_ITEM(["GIE1A2K0960281"])],
      },
    ],
  ),
  makeIeExchange(
    2,
    { name: "RECEIVED", description: "Received" },
    "GIE1B7M0920114",
    [],
    IE_02,
    "OI-028-2",
  ),
);

// Exchange List 에서도 진입 가능하도록 목록 row 추가
mockExchangeList.data.push(
  ...[
    { seq: 1, status: { name: "EXCHANGED", description: "Exchanged" } },
    { seq: 2, status: { name: "RECEIVED", description: "Received" } },
  ].map(
    ({ seq, status }) =>
      ({
        ...mockExchangeList.data[0],
        brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
        channelType: { name: "GM_Official_US", description: "GM_Official_US" },
        corporation: "US",
        claimId: `CLM-EXC-028-${seq}`,
        orderId: "ORD-20250201-028",
        exchangeId: `EXC-028-${seq}`,
        exchangeNo: `EXC-NO-20250201-028-${seq}`,
        exchangeShipmentNos: seq === 1 ? ["ESHIP-NO-20250201-028-1"] : [],
        originOrderNo: "GM-2025020128",
        purchaseNo: "PUR-028",
        createdAt: yesterday,
        ordererEmail: "olivia.bennett@example.com",
        ordererName: "Olivia Bennett",
        ordererPhone: "+1-555-0123",
        recipientName: "Olivia Bennett",
        recipientPhone: "+1-555-0123",
        pickupTrackingNo: `79464479028${seq}`,
        status,
      }) as (typeof mockExchangeList.data)[number],
  ),
);

// --- IE 그레이딩 표시 확인용 (ORD-20250201-032) ---
// 한 주문에 반품 3건 · 교환 3건 → Return info / Exchange info 에서 시나리오별 #RTN · #EXC 로 확인
// - 1: IE 01 x1 + IE 02 x1 (SKU 2개 각 1개) → A 1 / B 1
// - 2: IE 01 x3 (SKU 1개 3개) → D 2 + 미검수(NONE) 1
// - 3: IE 01 x2 + IE 02 x1 (SKU 2개 총 3개) → IE 01 E 2 / IE 02 C 1
// 반품은 Refunded, 교환은 Inspected 로 두어 기본 진입 시 그레이딩 노출 (시나리오 탭으로 상태 변경 가능)
const IE_GRADE_01 = {
  productCode: "11009001",
  productName: "GM X GOOGLE SMART GLASSES 01",
  sku: "S11009001",
  upcCode: "8809123459001",
  orderItemId: "OI-032-1",
};
const IE_GRADE_02 = {
  productCode: "11009002",
  productName: "GM X GOOGLE SMART GLASSES 02",
  sku: "S11009002",
  upcCode: "8809123459002",
  orderItemId: "OI-032-2",
};
type IeGradeProduct = typeof IE_GRADE_01;
type IeGradeLine = {
  product: IeGradeProduct;
  serials: string[];
  grades: Record<string, number>;
};
// IE 01: GIE1A2K09321xx / IE 02: GIE1B7M09322xx
const IE01_SN = (n: number) => `GIE1A2K09321${String(n).padStart(2, "0")}`;
const IE02_SN = (n: number) => `GIE1B7M09322${String(n).padStart(2, "0")}`;

const IE_GRADE_SCENARIOS: IeGradeLine[][] = [
  [
    { product: IE_GRADE_01, serials: [IE01_SN(1)], grades: { A: 1 } },
    { product: IE_GRADE_02, serials: [IE02_SN(1)], grades: { B: 1 } },
  ],
  [
    {
      product: IE_GRADE_01,
      serials: [IE01_SN(2), IE01_SN(3), IE01_SN(4)],
      grades: { D: 2 },
    },
  ],
  [
    {
      product: IE_GRADE_01,
      serials: [IE01_SN(5), IE01_SN(6)],
      grades: { E: 2 },
    },
    { product: IE_GRADE_02, serials: [IE02_SN(2)], grades: { C: 1 } },
  ],
];
// 교환은 반품과 다른 unit (시리얼 07~ / 03~)
const IE_GRADE_EXCHANGE_SCENARIOS: IeGradeLine[][] = [
  [
    { product: IE_GRADE_01, serials: [IE01_SN(7)], grades: { A: 1 } },
    { product: IE_GRADE_02, serials: [IE02_SN(3)], grades: { B: 1 } },
  ],
  [
    {
      product: IE_GRADE_01,
      serials: [IE01_SN(8), IE01_SN(9), IE01_SN(10)],
      grades: { D: 2 },
    },
  ],
  [
    {
      product: IE_GRADE_01,
      serials: [IE01_SN(11), IE01_SN(12)],
      grades: { E: 2 },
    },
    { product: IE_GRADE_02, serials: [IE02_SN(4)], grades: { C: 1 } },
  ],
];

const toIeGradeItem = ({ product, serials, grades }: IeGradeLine) => ({
  productCode: product.productCode,
  productName: product.productName,
  sku: product.sku,
  category: "INTELLIGENT EYEWEAR",
  serialNumbers: serials,
  quantity: serials.length,
  thumbnailUrl: "",
  upcCode: product.upcCode,
  gradeSummaries: grades,
});
const toIeGradeClaimItem = ({ product, serials }: IeGradeLine, id: string) => ({
  id,
  orderItemId: product.orderItemId,
  sku: product.sku,
  productCode: product.productCode,
  productName: product.productName,
  thumbnailUrl: "",
  quantity: serials.length,
  cancelQuantity: 0,
  components: [],
  products: [],
});

const mockIeGradingOrderItems = [
  {
    ...IE_SERIAL_ORDER_ITEMS[0],
    orderItemId: "OI-032-1",
    originItemId: "ORIG-032-1",
    sequence: 1,
    orderedQuantity: 12,
    shipmentQuantity: 12,
    shippedQuantity: 12,
    allocateQuantity: 12,
    subTotal: 7188,
  },
  {
    ...IE_SERIAL_ORDER_ITEMS[1],
    orderItemId: "OI-032-2",
    originItemId: "ORIG-032-2",
    sequence: 2,
    orderedQuantity: 4,
    shipmentQuantity: 4,
    shippedQuantity: 4,
    allocateQuantity: 4,
    subTotal: 2596,
  },
];

const mockIeGradingOrderDetail = {
  ...mockIeSerialOrderDetail,
  orderId: "ORD-20250201-032",
  originOrderNo: "GM-2025020132",
  purchaseNo: "PUR-032",
  tags: "",
  status: { name: "COMPLETED", description: "Completed" },
  items: mockIeGradingOrderItems,
  payments: [
    { ...mockIntelligentEyewearOrderDetail.payments[0], paidAmount: 9784 },
  ],
  shipments: [
    {
      ...mockIntelligentEyewearOrderDetail.shipments[0],
      id: "SHP-032-1",
      shipmentNo: "SHIP-20250201-032-1",
      wmsNo: "WMS-032-1",
      status: { name: "DELIVERED", description: "Delivered" },
      event: "DELIVERED",
      items: [
        toIeShipmentItem(
          mockIeGradingOrderItems[0],
          12,
          Array.from({ length: 12 }, (_, i) => IE01_SN(i + 1)),
        ),
        toIeShipmentItem(
          mockIeGradingOrderItems[1],
          4,
          Array.from({ length: 4 }, (_, i) => IE02_SN(i + 1)),
        ),
      ],
    },
  ],
};

mockReturnDetail.push(
  ...IE_GRADE_SCENARIOS.map(
    (lines, idx) =>
      ({
        ...mockReturnDetail[0],
        returnId: `RTN-032-${idx + 1}`,
        returnNo: `RTN-NO-20250201-032-${idx + 1}`,
        claimId: `CLM-RTN-032-${idx + 1}`,
        orderId: "ORD-20250201-032",
        originOrderNo: "GM-2025020132",
        status: { name: "REFUNDED", description: "Refunded" },
        delivery: {
          carrierCode: "UPS",
          trackingNo: `1Z999AA1012345032${idx + 1}`,
          deliveryType: "RETURN",
        },
        trackingUrl: `https://www.ups.com/track?tracknum=1Z999AA1012345032${idx + 1}`,
        items: lines.map(toIeGradeItem),
        claimItems: lines.map((line, i) =>
          toIeGradeClaimItem(line, `CI-RTN-032-${idx + 1}-${i + 1}`),
        ),
      }) as (typeof mockReturnDetail)[number],
  ),
);

mockReturnList.data.push(
  ...IE_GRADE_SCENARIOS.map(
    (_, idx) =>
      ({
        ...mockReturnList.data[0],
        brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
        channelType: { name: "GM_Official_US", description: "GM_Official_US" },
        corporation: "US",
        claimId: `CLM-RTN-032-${idx + 1}`,
        orderId: "ORD-20250201-032",
        returnId: `RTN-032-${idx + 1}`,
        returnNo: `RTN-NO-20250201-032-${idx + 1}`,
        originOrderNo: "GM-2025020132",
        purchaseNo: "PUR-032",
        createdAt: yesterday,
        ordererEmail: "olivia.bennett@example.com",
        ordererName: "Olivia Bennett",
        ordererPhone: "+1-555-0123",
        recipientName: "Olivia Bennett",
        recipientPhone: "+1-555-0123",
        reason: "Changed my mind",
        pickupTrackingNo: `1Z999AA1012345032${idx + 1}`,
        status: { name: "REFUNDED", description: "Refunded" },
      }) as (typeof mockReturnList.data)[number],
  ),
);

mockExchangeDetail.push(
  ...IE_GRADE_EXCHANGE_SCENARIOS.map(
    (lines, idx) =>
      ({
        ...mockExchangeDetail[0],
        exchangeId: `EXC-032-${idx + 1}`,
        exchangeNo: `EXC-NO-20250201-032-${idx + 1}`,
        claimId: `CLM-EXC-032-${idx + 1}`,
        orderId: "ORD-20250201-032",
        originOrderNo: "GM-2025020132",
        wmsNo: `WMS-EXC-032-${idx + 1}`,
        status: { name: "INSPECTED", description: "Inspected" },
        claimFault: "OPERATION",
        claimReason: "Defective - device not powering on",
        claimRequesterType: "OMS_ADMIN",
        claimCreatedBy: "cs.agent@example.com",
        pickupRecipient: IE_US_RECIPIENT,
        shipmentRecipient: IE_US_RECIPIENT,
        items: lines.map(toIeGradeItem),
        claimItems: lines.map((line, i) =>
          toIeGradeClaimItem(line, `CI-EXC-032-${idx + 1}-${i + 1}`),
        ),
        shipments: [],
      }) as unknown as (typeof mockExchangeDetail)[number],
  ),
);

mockExchangeList.data.push(
  ...IE_GRADE_EXCHANGE_SCENARIOS.map(
    (_, idx) =>
      ({
        ...mockExchangeList.data[0],
        brand: { name: "GENTLE_MONSTER", description: "Gentle Monster" },
        channelType: { name: "GM_Official_US", description: "GM_Official_US" },
        corporation: "US",
        claimId: `CLM-EXC-032-${idx + 1}`,
        orderId: "ORD-20250201-032",
        exchangeId: `EXC-032-${idx + 1}`,
        exchangeNo: `EXC-NO-20250201-032-${idx + 1}`,
        exchangeShipmentNos: [],
        originOrderNo: "GM-2025020132",
        purchaseNo: "PUR-032",
        createdAt: yesterday,
        ordererEmail: "olivia.bennett@example.com",
        ordererName: "Olivia Bennett",
        ordererPhone: "+1-555-0123",
        recipientName: "Olivia Bennett",
        recipientPhone: "+1-555-0123",
        pickupTrackingNo: `79464479032${idx + 1}`,
        status: { name: "INSPECTED", description: "Inspected" },
      }) as (typeof mockExchangeList.data)[number],
  ),
);

const makeIeReshipment = (
  seq: number,
  status: { name: string; description: string },
  serialNumbers: string[] | undefined,
  trackingNo?: string,
) =>
  ({
    ...mockReshipmentDetail[0],
    reshipmentId: `RS-028-${seq}`,
    reshipmentNo: `RS-20250201-028-${seq}`,
    claimId: `CLM-RS-028-${seq}`,
    orderId: "ORD-20250201-028",
    originOrderNo: "GM-2025020128",
    status,
    event: status,
    claimFault: "OPERATION",
    claimReason: "Missing item in package",
    claimCreatedBy: "cs.agent@example.com",
    updatedAt: now,
    shippedAt: trackingNo ? now : undefined,
    wmsNo: `WMS-RS-028-${seq}`,
    recipient: IE_US_RECIPIENT,
    delivery: {
      carrierCode: trackingNo ? "UPS" : undefined,
      trackingNo,
      deliveryType: trackingNo ? "STANDARD" : undefined,
    },
    deliveries: trackingNo
      ? [
          {
            trackingNo,
            trackingUrl: `https://www.ups.com/track?tracknum=${trackingNo}`,
          },
        ]
      : [],
    items: [
      {
        sku: "S11009001",
        productCode: "11009001",
        productName: "GM X GOOGLE SMART GLASSES 01",
        category: "INTELLIGENT EYEWEAR",
        quantity: 1,
        skuType: "PRODUCT",
        thumbnailUrl: "",
        serialNumbers,
      },
    ],
    claimItems: [
      {
        id: `CI-RS-028-${seq}`,
        sku: "S11009001",
        productCode: "11009001",
        productName: "GM X GOOGLE SMART GLASSES 01",
        quantity: 1,
        cancelQuantity: 0,
        thumbnailUrl: "",
      },
    ],
  }) as unknown as (typeof mockReshipmentDetail)[number];

mockReshipmentDetail.push(
  makeIeReshipment(
    1,
    { name: "SHIPPED", description: "Shipped" },
    ["GIE1A2K0970281"],
    "1Z999AA10123450411",
  ),
  // 프로토타입 상태 변경용 예시 시리얼 (Shipped 전에는 화면에서 숨김)
  makeIeReshipment(
    2,
    { name: "PICKING_REQUESTED", description: "Picking Requested" },
    ["GIE1A2K0970282"],
  ),
);

// 매장픽업 주문은 클레임(반품·교환·재출고) 없음 → 해당 탭은 빈 목록
const STORE_PICKUP_ORDER_IDS = [
  "ORD-20250201-029",
  "ORD-20250201-030",
  "ORD-20250201-031",
];

// --- Default success response ---
const successResponse = { result: true };

/**
 * URL 패턴과 HTTP 메서드에 기반하여 mock 데이터를 반환합니다.
 */
export function getMockResponse(url: string, method: string = "GET"): unknown {
  const path = url.split("?")[0];

  // POST mutations (상태 변경 API) - 성공 반환
  if (method !== "GET") {
    if (path.includes("/products") && method === "POST") {
      return mockProductList;
    }
    if (path.includes("/estimate-refund-fee")) {
      return {
        estimateRefundPayment: {
          totalAmount: 0,
          subtotal: 0,
          shippingFee: 0,
          taxAmount: 0,
          dutyAmount: 0,
        },
        netPayment: {
          totalAmount: 0,
          subtotal: 0,
          shippingFee: 0,
          taxAmount: 0,
          dutyAmount: 0,
        },
        orderPayment: {
          totalAmount: 410,
          subtotal: 410,
          shippingFee: 0,
          taxAmount: 0,
          dutyAmount: 0,
        },
        refundPayment: {
          totalAmount: 0,
          subtotal: 0,
          shippingFee: 0,
          taxAmount: 0,
          dutyAmount: 0,
        },
      };
    }
    return successResponse;
  }

  // Dashboard / Summary
  if (path.includes("/dashboard") || path.includes("/summary")) {
    return mockDashboardSummary;
  }

  // Order history: /orders/{id}/histories
  if (path.includes("/histories")) {
    return mockOrderHistory;
  }

  // Return detail: /returns/orders/{orderId} or /returns/{returnId}
  if (path.match(/\/returns\/orders\/[^/]+$/)) {
    const orderId = path.split("/").pop()?.toUpperCase();
    if (orderId && STORE_PICKUP_ORDER_IDS.includes(orderId)) return [];
    const filtered = mockReturnDetail.filter(
      (r: { orderId?: string }) => r.orderId?.toUpperCase() === orderId,
    );
    return filtered.length > 0 ? filtered : mockReturnDetail;
  }
  if (path.match(/\/returns\/[^/]+$/)) {
    const returnId = path.split("/").pop();
    const filtered = mockReturnDetail.filter(
      (r: { returnId: string }) => r.returnId === returnId,
    );
    return filtered.length > 0 ? filtered : mockReturnDetail;
  }

  // Exchange detail: /exchanges/orders/{orderId} or /exchanges/{exchangeId}
  if (path.match(/\/exchanges\/orders\/[^/]+$/)) {
    const orderId = path.split("/").pop()?.toUpperCase();
    if (orderId && STORE_PICKUP_ORDER_IDS.includes(orderId)) return [];
    const filtered = mockExchangeDetail.filter(
      (e: { orderId?: string }) => e.orderId?.toUpperCase() === orderId,
    );
    return filtered.length > 0 ? filtered : mockExchangeDetail;
  }
  if (path.match(/\/exchanges\/[^/]+$/)) {
    const exchangeId = path.split("/").pop()?.toUpperCase();
    const found = mockExchangeDetail.find(
      (e: { exchangeId: string }) => e.exchangeId?.toUpperCase() === exchangeId,
    );
    return found ? [found] : mockExchangeDetail;
  }

  // Reshipment detail: /reshipments/orders/{orderId}
  if (path.match(/\/reshipments\/orders\/[^/]+$/)) {
    const orderId = path.split("/").pop()?.toUpperCase();
    if (orderId && STORE_PICKUP_ORDER_IDS.includes(orderId)) return [];
    const filtered = mockReshipmentDetail.filter(
      (r: { originOrderNo?: string; orderId?: string }) =>
        r.originOrderNo?.toUpperCase() === orderId ||
        r.orderId?.toUpperCase() === orderId,
    );
    return filtered.length > 0 ? filtered : mockReshipmentDetail;
  }

  // Order detail: /orders/{orderId} (단일 주문 상세)
  if (path.match(/\/orders\/[^/]+$/)) {
    const orderId = path.split("/").pop();
    // 기프트카드 결제/구매 주문은 전용 상세 데이터 반환
    if (orderId?.toLowerCase() === "ord-20250201-009")
      return mockGiftCardPaidOrderDetail;
    if (orderId?.toLowerCase() === "ord-20250201-010")
      return mockGiftCardPurchaseOrderDetail;
    // 프로모션 증정 주문(제품당/주문당 GWP·PACKAGE) 전용 상세 데이터
    if (orderId?.toLowerCase() === "ord-20250201-014")
      return mockPromotionOrderDetail;
    // 프로모션(GWP) 적용 + Pending 주문 (Cancel Order 노출)
    if (orderId?.toLowerCase() === "ord-20250201-024")
      return mockPromotionPendingOrderDetail;
    // 반품 배송비 추가결제 주문 (확정 / 확정 전)
    if (orderId?.toLowerCase() === "ord-20250201-025")
      return mockAdditionalShippingFeeRefundedOrderDetail;
    if (orderId?.toLowerCase() === "ord-20250201-026")
      return mockAdditionalShippingFeePendingOrderDetail;
    // 반품 배송비 환불금 차감 주문 (확정)
    if (orderId?.toLowerCase() === "ord-20250201-027")
      return mockDeductShippingFeeRefundedOrderDetail;
    // 배송비를 계좌이체(DIRECT_DEPOSIT)로 환불한 주문
    if (orderId?.toLowerCase() === "ord-20250201-018")
      return mockDirectDepositOrderDetail;
    // GM US INTELLIGENT EYEWEAR 포함 주문 (전용 반품 사유 노출)
    if (orderId?.toLowerCase() === "ord-20250201-023")
      return mockIntelligentEyewearOrderDetail;
    // GM US INTELLIGENT EYEWEAR 시리얼 노출 (Shipped / Picking Requested 분할)
    if (orderId?.toLowerCase() === "ord-20250201-028")
      return mockIeSerialOrderDetail;
    // IE 그레이딩 표시 확인용 (반품 3건 · 교환 3건)
    if (orderId?.toLowerCase() === "ord-20250201-032")
      return mockIeGradingOrderDetail;
    // GM KR IE Store Pickup (Completed / Pickup Requested / Prepared)
    if (orderId?.toLowerCase() === "ord-20250201-029")
      return mockIeStorePickupCompletedOrderDetail;
    if (orderId?.toLowerCase() === "ord-20250201-030")
      return mockIeStorePickupRequestedOrderDetail;
    if (orderId?.toLowerCase() === "ord-20250201-031")
      return mockIeStorePickupPreparedOrderDetail;
    const listRow = (mockOrderList.content ?? mockOrderList.data)?.find(
      (r: { orderId: string }) =>
        r.orderId.toLowerCase() === orderId?.toLowerCase(),
    );
    if (listRow) {
      const lr = listRow as Record<string, unknown>;
      return {
        ...mockOrderDetail,
        orderId: listRow.orderId,
        originOrderNo: listRow.originOrderNo,
        purchaseNo: lr.purchaseNo ?? mockOrderDetail.purchaseNo,
        status: listRow.status,
        orderType: listRow.orderType,
        brand: listRow.brand,
        channelType: listRow.channelType,
        corporation: listRow.corporation,
        orderedAt: listRow.orderedAt,
        receiveMethod: lr.receiveMethod ?? "Delivery",
        tags: lr.tags ?? "",
        orderer: {
          ...mockOrderDetail.orderer,
          fullName: listRow.ordererName,
          email: listRow.ordererEmail,
          phone: listRow.ordererPhone.replace(/^\+\d+-/, ""),
        },
        recipient: {
          ...mockOrderDetail.recipient,
          fullName: listRow.recipientName,
          phone: listRow.recipientPhone.replace(/^\+\d+-/, ""),
        },
        // Partly Confirmed는 아직 출고 요청 전이므로 Shipment 정보 없음
        ...(listRow.status.name === "PARTLY_CONFIRMED" && { shipments: [] }),
        // TB 주문은 TB 제품(퍼퓸 밤 + 패키지, GWP, 증정) 구성으로 노출
        ...(listRow.brand.name === "TAMBURINS" && {
          items: mockPromotionOrderDetail.items,
          payments: mockPromotionOrderDetail.payments,
          shippingFee: mockPromotionOrderDetail.shippingFee,
        }),
      };
    }
    return mockOrderDetail;
  }

  // Order list
  if (path.includes("/orders")) {
    // Channel Filter 적용: channelTypes 쿼리로 채널명(channelType.name) 기준 필터링
    // Tags Filter 적용: tags 쿼리로 주문 태그(Pre-Order / Promotion / Lens) 기준 필터링
    const queryString = url.split("?")[1] ?? "";
    const searchParams = new URLSearchParams(queryString);
    const channelTypes = searchParams.getAll("channelTypes");
    const tags = searchParams.getAll("tags");

    if (channelTypes.length === 0 && tags.length === 0) {
      return mockOrderList;
    }

    const filtered = mockOrderList.data.filter((order) => {
      const matchedChannel =
        channelTypes.length === 0 ||
        channelTypes.includes(order.channelType.name);
      const orderTags = String(
        (order as { tags?: string }).tags ?? "",
      ).toLowerCase();
      const matchedTags =
        tags.length === 0 ||
        tags.some((tag) => orderTags.includes(tag.toLowerCase()));

      return matchedChannel && matchedTags;
    });

    return {
      ...mockOrderList,
      data: filtered,
      totalCount: filtered.length,
    };
  }

  // Return list
  if (path.includes("/returns")) {
    return mockReturnList;
  }

  // Exchange list
  if (path.includes("/exchanges")) {
    return mockExchangeList;
  }

  // Stock Distribution Setting
  // "/online-stock-settings", "/channel-stock-settings" 는 "/stock" 을 포함하지 않아 별도 분기
  if (path.includes("/online-stock-settings")) return mockDistributionSetting;
  if (path.includes("/channel-stock-settings"))
    return filterChannelStockSetting(url);

  // Channel detail / list
  // 단, "/stocks/channel-stock-overview" 같은 stock 경로는 제외 (stock 분기에서 처리)
  if (
    (path.includes("/channels") || path.includes("/channel")) &&
    !path.includes("stock")
  ) {
    if (path.match(/\/channels\/\d+$/) || path.match(/\/channel\/\d+$/)) {
      return mockChannelList[0];
    }
    return mockChannelList;
  }

  // Stock
  if (path.includes("/stock") || path.includes("/stocks")) {
    if (path.includes("/history")) return mockStockHistory;
    if (path.includes("/distribution") || path.includes("/setting"))
      return mockDistributionSetting;
    // GM KR(법인 KR) 선택 시 KR 채널 재고 데이터 반환 (쿼리스트링은 url에서 확인)
    if (url.includes("corporation=KR")) return mockStockDashboardKR;
    return mockStockDashboard;
  }

  // Products (PIM)
  if (path.includes("/products") || path.includes("/product")) {
    if (path.match(/\/products\/[^/]+$/) || path.match(/\/product\/[^/]+$/)) {
      return mockProductList.products[0];
    }
    return mockProductList;
  }

  // User / Auth permissions
  if (
    path.includes("/users") ||
    path.includes("/user") ||
    path.includes("/permissions") ||
    path.includes("/auth")
  ) {
    return mockUserPermissions;
  }

  // Fallback
  return successResponse;
}

/**
 * 프로토타입 모드용 기본 사용자 권한 데이터
 */
export const MOCK_USER_PERMISSIONS = mockUserPermissions.brands;
