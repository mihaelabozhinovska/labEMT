package finki.ukim.emt.booking.events;

public record AccommodationFullyBookedEvent(
        Long accommodationId,
        String accommodationName
) {
}