package finki.ukim.emt.booking.listeners;

import finki.ukim.emt.booking.events.AccommodationFullyBookedEvent;
import finki.ukim.emt.booking.events.AccommodationRentedEvent;
import finki.ukim.emt.booking.model.domain.ActivityLog;
import finki.ukim.emt.booking.repository.ActivityLogRepository;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class AccommodationEventListener {

    private final ActivityLogRepository activityLogRepository;

    public AccommodationEventListener(ActivityLogRepository activityLogRepository) {
        this.activityLogRepository = activityLogRepository;
    }

    @EventListener
    public void handleAccommodationRented(AccommodationRentedEvent event) {
        System.out.println("Accommodation rented: " + event.accommodationName() +
                ", remaining rooms: " + event.remainingRooms());

        activityLogRepository.save(
                new ActivityLog(
                        event.accommodationName(),
                        LocalDateTime.now(),
                        "RENTED"
                )
        );
    }

    @EventListener
    public void handleAccommodationFullyBooked(AccommodationFullyBookedEvent event) {
        System.out.println("Accommodation fully booked: " + event.accommodationName());

        activityLogRepository.save(
                new ActivityLog(
                        event.accommodationName(),
                        LocalDateTime.now(),
                        "FULLY_BOOKED"
                )
        );
    }
}