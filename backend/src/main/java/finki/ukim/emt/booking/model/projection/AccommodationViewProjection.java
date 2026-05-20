package finki.ukim.emt.booking.model.projection;

public interface AccommodationViewProjection {
    Long getId();
    String getAccommodationName();
    String getCategory();
    Integer getNumRooms();
    String getHostFullName();
    String getCountryName();
}