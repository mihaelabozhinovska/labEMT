package finki.ukim.emt.booking.service.application.impl;

import finki.ukim.emt.booking.model.domain.Accommodation;
import finki.ukim.emt.booking.model.domain.Host;
import finki.ukim.emt.booking.model.dto.*;
import finki.ukim.emt.booking.model.enums.Category;
import finki.ukim.emt.booking.model.enums.Condition;
import finki.ukim.emt.booking.model.projection.AccommodationCategoryStatsProjection;
import finki.ukim.emt.booking.model.projection.AccommodationDetailsView;
import finki.ukim.emt.booking.model.projection.AccommodationShortView;
import finki.ukim.emt.booking.model.projection.AccommodationViewProjection;
import finki.ukim.emt.booking.service.application.AccommodationApplicationService;
import finki.ukim.emt.booking.service.domain.AccommodationService;
import finki.ukim.emt.booking.service.domain.HostService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AccommodationApplicationServiceImpl implements AccommodationApplicationService {
    private final AccommodationService accommodationService;
    private final HostService hostService;

    public AccommodationApplicationServiceImpl(AccommodationService accommodationService, HostService hostService) {
        this.accommodationService = accommodationService;
        this.hostService = hostService;
    }

    @Override
    public List<DisplayAccommodationDto> findAll() {
        return DisplayAccommodationDto.from(accommodationService.findAll());
    }

    @Override
    public List<DisplayAccommodationDto> findAllByRented(Boolean rented) {
        return DisplayAccommodationDto.from(accommodationService.findAllByRented(rented));
    }

    @Override
    public DisplayAccommodationDto findById(Long id) {
        Accommodation accommodation = accommodationService.findById(id);
        return DisplayAccommodationDto.from(accommodation);
    }

    @Override
    public DisplayAccommodationDto create(CreateAccommodationDto createAccommodationDto) {
        Host host = hostService.findById(createAccommodationDto.hostId());
        return DisplayAccommodationDto.from(accommodationService.create(createAccommodationDto.toAccommodation(host)));
    }

    @Override
    public DisplayAccommodationDto update(Long id, CreateAccommodationDto createAccommodationDto) {
        Host host = hostService.findById(createAccommodationDto.hostId());
        return DisplayAccommodationDto.from(accommodationService.update(id, createAccommodationDto.toAccommodation(host)));
    }

    @Override
    public DisplayAccommodationDto delete(Long id) {
        return DisplayAccommodationDto.from(accommodationService.delete(id));
    }

    @Override
    public DisplayAccommodationDto rent(Long id) {
        return DisplayAccommodationDto.from(accommodationService.rent(id));
    }

    @Override
    public PagedResponseDto<DisplayAccommodationDto> search(Category category, Long hostId, String countryName, Integer minRooms, Boolean available, Condition condition, int page, int size, String sortBy, String direction) {
        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        PageRequest pageable = PageRequest.of(page, size, sort);

        Page<DisplayAccommodationDto> result = accommodationService
                .search(category, hostId, countryName, minRooms, available, condition, pageable)
                .map(DisplayAccommodationDto::from);

        return PagedResponseDto.from(result);
    }

    @Override
    public PagedResponseDto<AccommodationShortView> findAllShortProjection(int page, int size) {
        PageRequest pageable = PageRequest.of(page, size);
        return PagedResponseDto.from(accommodationService.findAllShortProjection(pageable));
    }

    @Override
    public PagedResponseDto<AccommodationDetailsView> findAllDetailedProjection(int page, int size) {
        PageRequest pageable = PageRequest.of(page, size);
        return PagedResponseDto.from(accommodationService.findAllDetailedProjection(pageable));
    }

    @Override
    public List<AccommodationViewProjection> findAllFromView() {
        return accommodationService.findAllFromView();
    }

    @Override
    public List<AccommodationCategoryStatsProjection> findAllCategoryStats() {
        return accommodationService.findAllCategoryStats();
    }

    @Override
    public List<PopularAccommodationDto> findTopPopularAccommodations(int limit) {
        return accommodationService.findTopPopularAccommodations(limit);
    }

    @Override
    public List<PopularHostDto> findTopPopularHosts(int limit) {
        return accommodationService.findTopPopularHosts(limit);
    }
}