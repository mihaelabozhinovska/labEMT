package finki.ukim.emt.booking.model.dto;

import finki.ukim.emt.booking.model.projection.PopularAccommodationProjection;

import java.util.List;

public record PopularAccommodationDto(
        String accommodationName,
        Long rentCount
) {
    public static PopularAccommodationDto from(PopularAccommodationProjection projection) {
        return new PopularAccommodationDto(
                projection.getAccommodationName(),
                projection.getRentCount()
        );
    }

    public static List<PopularAccommodationDto> from(List<PopularAccommodationProjection> projections) {
        return projections.stream().map(PopularAccommodationDto::from).toList();
    }
}