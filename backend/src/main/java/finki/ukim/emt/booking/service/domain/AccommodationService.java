package finki.ukim.emt.booking.service.domain;

import finki.ukim.emt.booking.model.domain.Accommodation;
import finki.ukim.emt.booking.model.dto.HostStatsDto;
import finki.ukim.emt.booking.model.projection.AccommodationCategoryStatsProjection;
import finki.ukim.emt.booking.model.projection.AccommodationDetailsView;
import finki.ukim.emt.booking.model.projection.AccommodationShortView;
import finki.ukim.emt.booking.model.projection.AccommodationViewProjection;
import finki.ukim.emt.booking.model.enums.Category;
import finki.ukim.emt.booking.model.enums.Condition;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import finki.ukim.emt.booking.model.dto.PopularAccommodationDto;
import finki.ukim.emt.booking.model.dto.PopularHostDto;

import java.util.List;

public interface AccommodationService {
    List<Accommodation> findAll();
    List<Accommodation> findAllByRented(Boolean rented);
    Accommodation findById(Long id);
    Accommodation create(Accommodation accommodation);
    Accommodation update(Long id, Accommodation accommodation);
    Accommodation delete(Long id);
    Accommodation rent(Long id);
    HostStatsDto getStatsByHost(Long hostId);
    List<PopularAccommodationDto> findTopPopularAccommodations(int limit);
    List<PopularHostDto> findTopPopularHosts(int limit);

    Page<Accommodation> search(Category category, Long hostId, String countryName, Integer minRooms, Boolean available, Condition condition, Pageable pageable);
    Accommodation findByIdWithHostAndCountry(Long id);
    Page<AccommodationShortView> findAllShortProjection(Pageable pageable);
    Page<AccommodationDetailsView> findAllDetailedProjection(Pageable pageable);
    List<AccommodationViewProjection> findAllFromView();
    List<AccommodationCategoryStatsProjection> findAllCategoryStats();
}