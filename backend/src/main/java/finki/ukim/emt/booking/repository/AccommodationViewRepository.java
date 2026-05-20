package finki.ukim.emt.booking.repository;

import finki.ukim.emt.booking.model.domain.AccommodationViewEntity;
import finki.ukim.emt.booking.model.projection.AccommodationViewProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AccommodationViewRepository extends JpaRepository<AccommodationViewEntity, Long> {
    List<AccommodationViewProjection> findAllProjectedBy();
}