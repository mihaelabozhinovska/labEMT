package finki.ukim.emt.booking.model.projection;

import finki.ukim.emt.booking.model.enums.Category;

public interface AccommodationDetailsView {
    Long getId();
    String getName();
    Category getCategory();
    Integer getNumRooms();
    String getHostName();
    String getHostSurname();
    String getCountryName();
}