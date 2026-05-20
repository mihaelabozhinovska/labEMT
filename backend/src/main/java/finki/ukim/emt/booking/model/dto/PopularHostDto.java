package finki.ukim.emt.booking.model.dto;

import finki.ukim.emt.booking.model.projection.PopularHostProjection;

import java.util.List;

public record PopularHostDto(
        Long hostId,
        String hostName,
        String hostSurname,
        Long rentCount
) {
    public static PopularHostDto from(PopularHostProjection projection) {
        return new PopularHostDto(
                projection.getHostId(),
                projection.getHostName(),
                projection.getHostSurname(),
                projection.getRentCount()
        );
    }

    public static List<PopularHostDto> from(List<PopularHostProjection> projections) {
        return projections.stream().map(PopularHostDto::from).toList();
    }
}