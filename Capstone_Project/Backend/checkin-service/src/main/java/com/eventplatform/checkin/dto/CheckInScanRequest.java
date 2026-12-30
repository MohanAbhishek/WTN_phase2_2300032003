package com.eventplatform.checkin.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CheckInScanRequest {
    private String qrData;
    private String ticketCode;
    private Long eventId;
    private String gateName;
}
