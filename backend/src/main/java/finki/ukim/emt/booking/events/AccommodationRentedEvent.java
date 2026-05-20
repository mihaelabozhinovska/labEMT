package finki.ukim.emt.booking.events;

public record AccommodationRentedEvent(
        Long accommodationId,
        String accommodationName,
        Integer remainingRooms
) {
}