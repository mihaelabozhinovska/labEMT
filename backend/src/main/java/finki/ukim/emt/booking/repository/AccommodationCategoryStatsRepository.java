package finki.ukim.emt.booking.repository;

import finki.ukim.emt.booking.model.domain.AccommodationCategoryStatsEntity;
import finki.ukim.emt.booking.model.projection.AccommodationCategoryStatsProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AccommodationCategoryStatsRepository extends JpaRepository<AccommodationCategoryStatsEntity, String> {
    List<AccommodationCategoryStatsProjection> findAllProjectedBy();
}