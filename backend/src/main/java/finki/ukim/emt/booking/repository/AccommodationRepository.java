package finki.ukim.emt.booking.repository;

import finki.ukim.emt.booking.model.domain.Accommodation;
import finki.ukim.emt.booking.model.projection.AccommodationDetailsView;
import finki.ukim.emt.booking.model.projection.AccommodationShortView;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface AccommodationRepository extends JpaRepository<Accommodation, Long> {

    @EntityGraph(attributePaths = {"host", "host.country"})
    Page<Accommodation> findAllByHost_IdAndHost_Country_NameContainingIgnoreCaseAndCategoryAndNumRoomsGreaterThanEqual(
            Long hostId,
            String countryName,
            finki.ukim.emt.booking.model.enums.Category category,
            Integer numRooms,
            Pageable pageable
    );

    @EntityGraph(attributePaths = {"host", "host.country"})
    @Query("""
        SELECT a
        FROM Accommodation a
        WHERE (:category IS NULL OR a.category = :category)
          AND (:hostId IS NULL OR a.host.id = :hostId)
          AND (:countryName IS NULL OR a.host.country.name LIKE %:countryName%)
          AND (:minRooms IS NULL OR a.numRooms >= :minRooms)
          AND (:available IS NULL OR (:available = true AND a.numRooms > 0) OR (:available = false AND a.numRooms = 0))
          AND (:condition IS NULL OR a.condition = :condition)
    """)
    Page<Accommodation> search(
            finki.ukim.emt.booking.model.enums.Category category,
            Long hostId,
            String countryName,
            Integer minRooms,
            Boolean available,
            finki.ukim.emt.booking.model.enums.Condition condition,
            Pageable pageable
    );

    @EntityGraph(attributePaths = {"host", "host.country"})
    @Query("SELECT a FROM Accommodation a WHERE a.id = :id")
    java.util.Optional<Accommodation> findByIdWithHostAndCountry(Long id);

    Page<AccommodationShortView> findAllProjectedBy(Pageable pageable);

    @Query("""
        SELECT a.id AS id,
               a.name AS name,
               a.category AS category,
               a.numRooms AS numRooms,
               a.host.name AS hostName,
               a.host.surname AS hostSurname,
               a.host.country.name AS countryName
        FROM Accommodation a
    """)
    Page<AccommodationDetailsView> findAllDetailedProjectedBy(Pageable pageable);

    @Query("SELECT COUNT(a) FROM Accommodation a WHERE a.host.id = :hostId")
    Long countTotalByHost(Long hostId);

    @Query("SELECT COUNT(a) FROM Accommodation a WHERE a.host.id = :hostId AND a.condition = 'GOOD'")
    Long countGoodByHost(Long hostId);

    @Query("SELECT COUNT(a) FROM Accommodation a WHERE a.host.id = :hostId AND a.condition = 'BAD'")
    Long countBadByHost(Long hostId);

    @Query("""
        SELECT COALESCE(SUM(a.numRooms),0)
        FROM Accommodation a
        WHERE a.host.id = :hostId AND a.rented = true
    """)
    Long countRentedRooms(Long hostId);
}