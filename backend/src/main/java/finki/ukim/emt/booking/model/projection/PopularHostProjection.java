package finki.ukim.emt.booking.model.projection;

public interface PopularHostProjection {
    Long getHostId();
    String getHostName();
    String getHostSurname();
    Long getRentCount();
}