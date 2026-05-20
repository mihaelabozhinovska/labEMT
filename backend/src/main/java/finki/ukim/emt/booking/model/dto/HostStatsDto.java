package finki.ukim.emt.booking.model.dto;

public record HostStatsDto(
        Long totalAccommodations,
        Long goodAccommodations,
        Long badAccommodations,
        Long rentedRooms
) {}