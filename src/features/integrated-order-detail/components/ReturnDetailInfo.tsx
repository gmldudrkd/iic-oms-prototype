import { Chip } from "@mui/material";
import { Button } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";

import EditRecipientInfo from "@/features/integrated-order-detail/components/EditRecipientInfo";
import RefundGradingContent from "@/features/integrated-order-detail/components/RefundGradingContent";
import ReturnShippingFeeInfo, {
  ClaimRefund,
  ClaimShippingFee,
} from "@/features/integrated-order-detail/components/ReturnShippingFeeInfo";
import {
  RETURN_SERIAL_HIDDEN_STATUSES,
  RETURN_SERIAL_VISIBLE_STATUSES,
  SerialTable,
  getReturnSerialRows,
} from "@/features/integrated-order-detail/components/SerialInfo";
import usePatchReturnCancel from "@/features/integrated-order-detail/hooks/usePatchReturnCancel";
import usePatchReturnRequestPickup from "@/features/integrated-order-detail/hooks/usePatchReturnRequestPickup";
import {
  transformReturnDetail,
  transformRowsReturnDetail,
} from "@/features/integrated-order-detail/models/transforms";
import {
  LIST_COLUMNS_RETURN_DETAIL,
  LIST_COLUMNS_PRODUCT_INSPECTION_RESULT,
} from "@/features/integrated-order-detail/modules/columns";
import { NOT_STARTED } from "@/features/integrated-order-detail/modules/constants";
import { DATA_GRID_STYLES_PRODUCT_INSPECTION } from "@/features/integrated-order-detail/modules/styles";
import { getRecipientPhone } from "@/features/integrated-order-detail/modules/utils";
import { DATA_GRID_STYLES } from "@/features/integrated-order-list/modules/styles";

import ContentDialog from "@/shared/components/dialog/ContentDialog";
import ModalBump from "@/shared/components/modal/ModalBump";
import {
  DetailGrid,
  DetailGridSingle,
} from "@/shared/components/table/tableStyle";
import { Cell } from "@/shared/components/table/tableStyle";
import Title from "@/shared/components/text/Title";
import { ReturnDetailResponse } from "@/shared/generated/oms/types/Return";
import { queryKeys } from "@/shared/queryKeys";
import { useTimezoneStore } from "@/shared/stores/useTimezoneStore";
import { MUIDataGridTheme } from "@/shared/styles/theme";
import { formatAddress, getDisabledText } from "@/shared/utils/stringUtils";

import IconArrowDropDownFilled from "@/assets/icons/IconArrowDropDownFilled";

interface Props {
  returnData: ReturnDetailResponse;
  corporation?: string;
}

export default function ReturnDetailInfo({ returnData, corporation }: Props) {
  const { timezone } = useTimezoneStore();
  const { orderId } = useParams<{ orderId: string }>();
  const queryClient = useQueryClient();

  const [isExpanded, setIsExpanded] = useState(true);
  const [open, setOpen] = useState<string | null>(null);
  const [grades, setGrades] = useState<Record<string, string>>({});

  const handleGradeChange = useCallback((key: string, value: string) => {
    setGrades((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSelectAllGrade = useCallback(
    (grade: string) => {
      const newGrades: Record<string, string> = {};
      returnData.items.forEach((item) => {
        Array.from({ length: item.quantity }, (_, i) => {
          newGrades[`${item.productCode}-${i}`] = grade;
        });
      });
      setGrades(newGrades);
    },
    [returnData.items],
  );

  const handleResetGrades = useCallback(() => {
    setGrades({});
  }, []);

  const allGraded = useMemo(() => {
    const totalUnits = returnData.items.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );
    const gradedCount = Object.values(grades).filter((g) => g !== "").length;
    return totalUnits > 0 && gradedCount === totalUnits;
  }, [grades, returnData.items]);

  const { mutate: mutateRequestPickup } = usePatchReturnRequestPickup({
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.returnDetail(orderId),
      });
      setOpen(null);
    },
  });
  const { mutate: mutateCancelReturn } = usePatchReturnCancel({
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.returnDetail(orderId),
      });
      setOpen(null);
    },
  });

  const returnDetail = useMemo(
    () => transformReturnDetail(returnData, timezone),
    [returnData, timezone],
  );
  const rows = useMemo(
    () => transformRowsReturnDetail(returnData),
    [returnData],
  );

  const serialRows = useMemo(
    () => getReturnSerialRows(returnData.items),
    [returnData.items],
  );

  const buttonConditions = useMemo(() => {
    return {
      pickupRequest: returnData.status.name === "PENDING",
      changeToCancel:
        returnData.status.name === "PENDING" ||
        returnData.status.name === "PICKUP_ONGOING",
      refund:
        (returnData.status.name === "RECEIVED" ||
          returnData.status.name === "PICKUP_REQUESTED" ||
          returnData.status.name === "PICKUP_ONGOING") &&
        corporation === "CA",
    };
  }, [returnData, corporation]);

  const isReceived = returnData.status.name === "RECEIVED";

  // FORCE REFUND 여부 (Return Method에 "force refund" 포함)
  const isForceRefund = (returnDetail.returnMethod ?? "")
    .toLowerCase()
    .includes("force refund");

  return (
    <div className="mx-[24px] rounded-[5px] border border-outlined bg-white">
      {/* title */}
      <button
        className="flex w-full items-center gap-[8px] bg-return p-[16px] text-[14px] font-medium text-white"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? (
          <IconArrowDropDownFilled />
        ) : (
          <IconArrowDropDownFilled className="rotate-[270deg]" />
        )}
        <p className="text-[16px] font-bold">#{returnData.returnNo}</p>
        {isForceRefund && (
          <span
            className="ml-auto rounded-[4px] px-[10px] py-[5px] text-[13px] font-bold leading-none text-white"
            style={{ backgroundColor: "#B23A00" }}
          >
            FORCE REFUND
          </span>
        )}
      </button>

      {isExpanded && (
        <>
          {/* dataGrid */}
          <div className="p-[24px]">
            <ThemeProvider theme={MUIDataGridTheme}>
              <DataGrid
                columns={LIST_COLUMNS_RETURN_DETAIL as GridColDef[]}
                rows={rows}
                disableColumnMenu
                disableRowSelectionOnClick
                disableColumnFilter
                disableColumnSelector
                disableColumnSorting
                hideFooter
                sx={DATA_GRID_STYLES}
                rowSpanning={true}
              />
            </ThemeProvider>
            {/* INTELLIGENT EYEWEAR 반품 제품 시리얼 (제품·수량별) */}
            {!RETURN_SERIAL_HIDDEN_STATUSES.includes(
              returnData.status.name,
            ) && (
              <SerialTable
                rows={serialRows}
                isVisible={RETURN_SERIAL_VISIBLE_STATUSES.includes(
                  returnData.status.name,
                )}
                availableAfter="Refunded"
                className="mt-[16px]"
              />
            )}
            <div className="mt-[16px]">
              <Title
                text="Product Inspection Result"
                classNames="!text-[14px]"
              />
              <ThemeProvider theme={MUIDataGridTheme}>
                <DataGrid
                  columns={
                    LIST_COLUMNS_PRODUCT_INSPECTION_RESULT as GridColDef[]
                  }
                  rows={returnDetail.productInspectionResult.map((row) => ({
                    ...row,
                    gradeVisible: RETURN_SERIAL_VISIBLE_STATUSES.includes(
                      returnData.status.name,
                    ),
                  }))}
                  disableColumnMenu
                  disableRowSelectionOnClick
                  disableColumnFilter
                  disableColumnSelector
                  disableColumnSorting
                  hideFooter
                  sx={DATA_GRID_STYLES_PRODUCT_INSPECTION}
                />
              </ThemeProvider>
            </div>
            {/* 반품 환불 정보 (상품 환불액 · 배송비 · 최종 환불액) */}
            <ReturnShippingFeeInfo
              refund={
                (returnData as unknown as { refund?: ClaimRefund }).refund
              }
              shippingFee={
                (returnData as unknown as { shippingFee?: ClaimShippingFee })
                  .shippingFee
              }
              timezone={timezone}
            />
          </div>

          {/* dataTable */}
          <DetailGrid className="border-t border-solid border-[#E0E0E0]">
            <div>
              <h3>Party at Fault</h3>
              <Cell>{returnDetail.claimFault}</Cell>
            </div>
            <div>
              <h3>Return reason</h3>
              <Cell>{returnDetail.returnReason}</Cell>
            </div>
          </DetailGrid>
          <DetailGrid>
            <div>
              <h3>Pickup</h3>
              <Cell>
                {(() => {
                  const m = returnDetail.returnMethod?.toLowerCase() ?? "";
                  if (
                    m.includes("without pickup") ||
                    m.includes("force refund")
                  )
                    return "Not Requested";
                  const s = returnData.status.name;
                  if (
                    m.includes("pickup") ||
                    s === "PICKUP_REQUESTED" ||
                    s === "PICKUP_ONGOING" ||
                    s === "RECEIVED"
                  )
                    return "Requested";
                  return "-";
                })()}
              </Cell>
            </div>
            <div>
              <h3>Return Method</h3>
              <Cell>{isForceRefund ? "-" : returnDetail.returnMethod}</Cell>
            </div>
          </DetailGrid>
          <DetailGridSingle>
            <div>
              <h3>Status</h3>
              <Cell>
                <Chip label={returnDetail.returnStatus} color="warning" />
                <span className="ml-[17px] text-[13px] font-medium text-[rgba(0,0,0,0.38)]">
                  {returnDetail.returnUpdatedDate}
                </span>

                <div className="ml-auto flex gap-[8px]">
                  {buttonConditions.pickupRequest && (
                    <>
                      <Button
                        color="primary"
                        size="small"
                        onClick={() => setOpen("PICKUP_REQUEST")}
                      >
                        Pickup Request
                      </Button>
                      <ModalBump
                        open={open === "PICKUP_REQUEST"}
                        setOpen={(open) =>
                          setOpen(open ? "PICKUP_REQUEST" : null)
                        }
                        text="Request a pickup for this return? This will start the return process."
                        dialogCloseLabel="Cancel"
                        dialogConfirmLabel="Confirm Pickup"
                        handleClose={() => setOpen(null)}
                        handlePost={() =>
                          mutateRequestPickup(returnData.returnId)
                        }
                        closeButtonClassNames="!text-default"
                      />
                    </>
                  )}

                  {/* Refund - 항상 노출, 환불 가능 조건이 아니면 비활성화 */}
                  <Button
                    color="primary"
                    size="small"
                    disabled={!buttonConditions.refund}
                    onClick={() => {
                      handleResetGrades();
                      setOpen(isReceived ? "REFUND" : "REFUND_PRECONFIRM");
                    }}
                  >
                    Refund
                  </Button>

                  {/* Cancel Return - 항상 노출 */}
                  <Button
                    color="primary"
                    size="small"
                    onClick={() => {
                      // Pickup Ongoing은 창고 수령 안내 경고, 그 외는 바로 취소 처리
                      if (returnData.status.name === "PICKUP_ONGOING") {
                        setOpen("CANCEL_RETURN_WAREHOUSE");
                      } else {
                        mutateCancelReturn(returnData.returnId);
                      }
                    }}
                  >
                    Cancel Return
                  </Button>

                  {/* Pickup Ongoing 상태에서의 취소 경고 */}
                  <ModalBump
                    open={open === "CANCEL_RETURN_WAREHOUSE"}
                    setOpen={(open) =>
                      setOpen(open ? "CANCEL_RETURN_WAREHOUSE" : null)
                    }
                    text={
                      "The return item has already been dropped off by the customer and is currently being received at the warehouse.\nIf you cancel this return, you'll need to re-register it later using the tracking number.\nDo you want to continue?"
                    }
                    dialogCloseLabel="Cancel"
                    dialogConfirmLabel="Continue"
                    handleClose={() => setOpen(null)}
                    handlePost={() => mutateCancelReturn(returnData.returnId)}
                    closeButtonClassNames="!text-default"
                    postButtonClassNames="!text-primary"
                  />

                  {/* Refund 관련 모달 */}
                  <ModalBump
                    open={open === "REFUND_PRECONFIRM"}
                    setOpen={(isOpen) =>
                      setOpen(isOpen ? "REFUND_PRECONFIRM" : null)
                    }
                    text="This claim is not yet marked as received in the system. If the parcel has actually arrived and inspection is complete, you may proceed. Do you want to complete the inspection?"
                    dialogCloseLabel="Cancel"
                    dialogConfirmLabel="Confirm"
                    handleClose={() => setOpen(null)}
                    handlePost={() => setOpen("REFUND")}
                    closeButtonClassNames="!text-default"
                  />
                  <ContentDialog
                    open={open === "REFUND"}
                    setOpen={(isOpen) => setOpen(isOpen ? "REFUND" : null)}
                    dialogTitle="반품 Grading"
                    maxWidth="sm"
                    dialogContent={
                      <RefundGradingContent
                        items={returnData.items}
                        grades={grades}
                        onGradeChange={handleGradeChange}
                        onSelectAllGrade={handleSelectAllGrade}
                        onReset={handleResetGrades}
                      />
                    }
                    dialogCloseLabel="Cancel"
                    dialogConfirmLabel="Confirm"
                    handleClose={() => setOpen(null)}
                    handlePost={() => setOpen(null)}
                    buttonDisable={!allGraded}
                    variant="outlined"
                  />
                </div>
              </Cell>
            </div>
          </DetailGridSingle>
          <DetailGrid>
            <div>
              <h3>Recipient Name</h3>
              <Cell>{returnDetail.recipientName}</Cell>
            </div>
            <div>
              <h3>Recipient No</h3>
              <Cell>
                {getRecipientPhone(
                  returnDetail.phoneCountryNo,
                  returnDetail.recipientPhone,
                )}
              </Cell>
            </div>
          </DetailGrid>
          <DetailGridSingle>
            <div>
              <h3>Pickup Address</h3>
              <Cell>
                {formatAddress(
                  returnDetail.pickupAddress.postcode,
                  returnDetail.pickupAddress.countryRegion,
                  returnDetail.pickupAddress.stateProvince,
                  returnDetail.pickupAddress.city,
                  returnDetail.pickupAddress.address1,
                  returnDetail.pickupAddress.address2,
                )}

                <div className="ml-auto flex gap-[8px]">
                  <EditRecipientInfo
                    returnData={returnData}
                    returnId={returnData.returnId}
                    disabled={returnData.status.name !== "PENDING"}
                  />
                </div>
              </Cell>
            </div>
          </DetailGridSingle>
          <DetailGrid>
            <div>
              <h3>Carrier</h3>
              <Cell>
                <span
                  className={`${getDisabledText(returnDetail.carrier, NOT_STARTED)}`}
                >
                  {returnDetail.carrier}
                </span>
              </Cell>
            </div>
            <div>
              <h3>Tracking No</h3>
              <Cell>
                <span
                  className={`${getDisabledText(returnDetail.trackingNo, NOT_STARTED)}`}
                >
                  {returnDetail.trackingNo}
                </span>
                <Button
                  color="primary"
                  size="small"
                  className="!ml-auto"
                  disabled={!returnDetail.trackingUrl}
                  onClick={() => {
                    if (returnDetail.trackingUrl) {
                      window.open(returnDetail.trackingUrl, "_blank");
                    }
                  }}
                >
                  Track shipping
                </Button>
              </Cell>
            </div>
          </DetailGrid>
          <DetailGridSingle>
            <div>
              <h3>Registered By</h3>
              <Cell>{returnDetail.registeredBy}</Cell>
            </div>
          </DetailGridSingle>
        </>
      )}
    </div>
  );
}
