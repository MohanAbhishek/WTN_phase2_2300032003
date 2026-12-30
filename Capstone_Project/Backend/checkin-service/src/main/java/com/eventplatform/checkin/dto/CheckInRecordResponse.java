package com.eventplatform.checkin.dto;

import com.eventplatform.checkin.model.CheckInRecord;
import com.eventplatform.checkin.model.CheckInStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CheckInRecordResponse {
    private Long id;
    private String ticketCode;
    private String bookingReference;
    private Long eventId;
    private String eventTitle;
    private Long attendeeUserId;
    private String attendeeName;
    private String attendeeEmail;
    private Long checkedInByUserId;
    private CheckInStatus status;
    private String gateName;
    private String notes;
    private LocalDateTime checkedInAt;

    public static CheckInRecordResponse fromEntity(CheckInRecord record) {
        return CheckInRecordResponse.builder()
                .id(record.getId())
                .ticketCode(record.getTicketCode())
                .bookingReference(record.getBookingReference())
                .eventId(record.getEventId())
                .eventTitle(record.getEventTitle())
                .attendeeUserId(record.getAttendeeUserId())
                .attendeeName(record.getAttendeeName())
                .attendeeEmail(record.getAttendeeEmail())
                .checkedInByUserId(record.getCheckedInByUserId())
                .status(record.getStatus())
                .gateName(record.getGateName())
                .notes(record.getNotes())
                .checkedInAt(record.getCheckedInAt())
                .build();
    }
}
