package finki.ukim.emt.booking.scheduler;

import jakarta.persistence.EntityManager;
import jakarta.transaction.Transactional;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class MaterializedViewRefreshScheduler {

    private final EntityManager entityManager;

    public MaterializedViewRefreshScheduler(EntityManager entityManager) {
        this.entityManager = entityManager;
    }

    @Transactional
    @Scheduled(fixedRateString = "${app.materialized-view.refresh-rate-ms:60000}")
    public void refreshMaterializedView() {
        entityManager
                .createNativeQuery("REFRESH MATERIALIZED VIEW accommodation_category_stats_mv")
                .executeUpdate();

        System.out.println("Materialized view refreshed successfully.");
    }
}