package com.eventplatform.checkin.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "checkin_records", indexes = {
        @Index(name = "idx_ticket_code", columnList = "ticketCode"),
        @Index(name = "idx_event_id", columnList = "eventId"),
        @Index(name = "idx_status", columnList = "status")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CheckInRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String ticketCode;

    private String bookingReference;

    private Long eventId;

    private String eventTitle;

    private Long attendeeUserId;

    private String attendeeName;

    private String attendeeEmail;

    @Column(nullable = false)
    private Long checkedInByUserId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CheckInStatus status;

    @Column(nullable = false)
    @Builder.Default
    private String gateName = "Main Entrance";

    private String notes;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime checkedInAt;
}
