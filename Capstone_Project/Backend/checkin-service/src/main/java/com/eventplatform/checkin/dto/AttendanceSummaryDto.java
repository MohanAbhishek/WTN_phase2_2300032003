package com.eventplatform.checkin.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendanceSummaryDto {
    private Long eventId;
    private long totalSuccessfulCheckIns;
    private long duplicateAttemptsBlocked;
    private long invalidAttemptsBlocked;
    private long cancelledAttemptsBlocked;
    private long eventMismatchBlocked;
    private List<CheckInRecordResponse> recentCheckIns;
}
