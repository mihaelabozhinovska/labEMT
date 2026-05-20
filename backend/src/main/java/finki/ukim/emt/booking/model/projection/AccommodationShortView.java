package finki.ukim.emt.booking.model.projection;

import finki.ukim.emt.booking.model.enums.Category;

public interface AccommodationShortView {
    Long getId();
    String getName();
    Category getCategory();
    Integer getNumRooms();
}