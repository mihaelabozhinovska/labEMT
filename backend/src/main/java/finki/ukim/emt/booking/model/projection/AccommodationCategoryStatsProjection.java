package finki.ukim.emt.booking.model.projection;

public interface AccommodationCategoryStatsProjection {
    String getCategory();
    Long getTotalAccommodations();
    Long getTotalRooms();
    Double getAverageRooms();
}