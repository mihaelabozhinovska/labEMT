package finki.ukim.emt.booking.service.application;

import finki.ukim.emt.booking.model.dto.*;
import finki.ukim.emt.booking.model.enums.Category;
import finki.ukim.emt.booking.model.enums.Condition;
import finki.ukim.emt.booking.model.projection.AccommodationCategoryStatsProjection;
import finki.ukim.emt.booking.model.projection.AccommodationDetailsView;
import finki.ukim.emt.booking.model.projection.AccommodationShortView;
import finki.ukim.emt.booking.model.projection.AccommodationViewProjection;

import java.util.List;

public interface AccommodationApplicationService {
    List<DisplayAccommodationDto> findAll();
    List<DisplayAccommodationDto> findAllByRented(Boolean rented);
    DisplayAccommodationDto findById(Long id);
    DisplayAccommodationDto create(CreateAccommodationDto createAccommodationDto);
    DisplayAccommodationDto update(Long id, CreateAccommodationDto createAccommodationDto);
    DisplayAccommodationDto delete(Long id);
    DisplayAccommodationDto rent(Long id);
    List<PopularAccommodationDto> findTopPopularAccommodations(int limit);
    List<PopularHostDto> findTopPopularHosts(int limit);

    PagedResponseDto<DisplayAccommodationDto> search(Category category, Long hostId, String countryName, Integer minRooms, Boolean available, Condition condition, int page, int size, String sortBy, String direction);
    PagedResponseDto<AccommodationShortView> findAllShortProjection(int page, int size);
    PagedResponseDto<AccommodationDetailsView> findAllDetailedProjection(int page, int size);

    List<AccommodationViewProjection> findAllFromView();
    List<AccommodationCategoryStatsProjection> findAllCategoryStats();
}