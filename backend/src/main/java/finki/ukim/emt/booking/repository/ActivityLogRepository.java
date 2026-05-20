package finki.ukim.emt.booking.repository;

import finki.ukim.emt.booking.model.domain.ActivityLog;
import finki.ukim.emt.booking.model.projection.PopularAccommodationProjection;
import finki.ukim.emt.booking.model.projection.PopularHostProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {

    @Query(value = """
            SELECT 
                al.accommodation_name AS accommodationName,
                COUNT(*) AS rentCount
            FROM activity_logs al
            WHERE al.event_type = 'RENTED'
            GROUP BY al.accommodation_name
            ORDER BY rentCount DESC
            LIMIT :limit
            """, nativeQuery = true)
    List<PopularAccommodationProjection> findTopPopularAccommodations(int limit);

    @Query(value = """
        SELECT
            h.id AS hostId,
            h.name AS hostName,
            h.surname AS hostSurname,
            COUNT(*) AS rentCount
        FROM activity_logs al
        JOIN accommodations a ON a.name = al.accommodation_name
        JOIN hosts h ON h.id = a.host_id
        WHERE al.event_type = 'RENTED'
        GROUP BY h.id, h.name, h.surname
        ORDER BY rentCount DESC
        LIMIT :limit
        """, nativeQuery = true)
    List<PopularHostProjection> findTopPopularHosts(int limit);
}