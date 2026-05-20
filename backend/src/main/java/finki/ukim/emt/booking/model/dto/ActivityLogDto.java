package finki.ukim.emt.booking.model.dto;

import finki.ukim.emt.booking.model.domain.ActivityLog;

import java.time.LocalDateTime;
import java.util.List;

public record ActivityLogDto(
        Long id,
        String accommodationName,
        LocalDateTime eventTime,
        String eventType
) {
    public static ActivityLogDto from(ActivityLog activityLog) {
        return new ActivityLogDto(
                activityLog.getId(),
                activityLog.getAccommodationName(),
                activityLog.getEventTime(),
                activityLog.getEventType()
        );
    }

    public static List<ActivityLogDto> from(List<ActivityLog> logs) {
        return logs.stream().map(ActivityLogDto::from).toList();
    }
}