package finki.ukim.emt.booking.model.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import org.hibernate.annotations.Immutable;

@Entity
@Getter
@Immutable
@Table(name = "accommodation_category_stats_mv")
public class AccommodationCategoryStatsEntity {

    @Id
    private String category;

    private Long totalAccommodations;
    private Long totalRooms;
    private Double averageRooms;
}