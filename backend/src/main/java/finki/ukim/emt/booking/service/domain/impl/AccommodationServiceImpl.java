package finki.ukim.emt.booking.service.domain.impl;

import finki.ukim.emt.booking.events.AccommodationFullyBookedEvent;
import finki.ukim.emt.booking.events.AccommodationRentedEvent;
import finki.ukim.emt.booking.model.domain.Accommodation;
import finki.ukim.emt.booking.model.dto.HostStatsDto;
import finki.ukim.emt.booking.model.enums.Category;
import finki.ukim.emt.booking.model.enums.Condition;
import finki.ukim.emt.booking.model.exception.AccommodationNotAvailableException;
import finki.ukim.emt.booking.model.exception.ResourceNotFoundException;
import finki.ukim.emt.booking.model.projection.AccommodationCategoryStatsProjection;
import finki.ukim.emt.booking.model.projection.AccommodationDetailsView;
import finki.ukim.emt.booking.model.projection.AccommodationShortView;
import finki.ukim.emt.booking.model.projection.AccommodationViewProjection;
import finki.ukim.emt.booking.repository.AccommodationCategoryStatsRepository;
import finki.ukim.emt.booking.repository.AccommodationRepository;
import finki.ukim.emt.booking.repository.AccommodationViewRepository;
import finki.ukim.emt.booking.service.domain.AccommodationService;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import finki.ukim.emt.booking.model.dto.PopularAccommodationDto;
import finki.ukim.emt.booking.model.dto.PopularHostDto;
import finki.ukim.emt.booking.repository.ActivityLogRepository;

import java.util.List;

@Service
public class AccommodationServiceImpl implements AccommodationService {

    private final AccommodationRepository accommodationRepository;
    private final AccommodationViewRepository accommodationViewRepository;
    private final AccommodationCategoryStatsRepository accommodationCategoryStatsRepository;
    private final ApplicationEventPublisher applicationEventPublisher;
    private final ActivityLogRepository activityLogRepository;

    public AccommodationServiceImpl(
            AccommodationRepository accommodationRepository,
            AccommodationViewRepository accommodationViewRepository,
            AccommodationCategoryStatsRepository accommodationCategoryStatsRepository,
            ApplicationEventPublisher applicationEventPublisher,
            ActivityLogRepository activityLogRepository
    ) {
        this.accommodationRepository = accommodationRepository;
        this.accommodationViewRepository = accommodationViewRepository;
        this.accommodationCategoryStatsRepository = accommodationCategoryStatsRepository;
        this.applicationEventPublisher = applicationEventPublisher;
        this.activityLogRepository = activityLogRepository;
    }

    @Override
    public List<Accommodation> findAll() {
        return accommodationRepository.findAll();
    }

    @Override
    public List<Accommodation> findAllByRented(Boolean rented) {
        return accommodationRepository.findAll()
                .stream()
                .filter(a -> a.getRented().equals(rented))
                .toList();
    }

    @Override
    public Accommodation findById(Long id) {
        return accommodationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        String.format("Accommodation with id %d not found!", id)));
    }

    @Override
    public Accommodation create(Accommodation accommodation) {
        return accommodationRepository.save(accommodation);
    }

    @Override
    public Accommodation update(Long id, Accommodation accommodation) {
        Accommodation existing = accommodationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        String.format("Accommodation with id %d not found!", id)));

        existing.setName(accommodation.getName());
        existing.setCategory(accommodation.getCategory());
        existing.setHost(accommodation.getHost());
        existing.setNumRooms(accommodation.getNumRooms());
        existing.setCondition(accommodation.getCondition());
        existing.setRented(accommodation.getRented());

        return accommodationRepository.save(existing);
    }

    @Override
    public Accommodation delete(Long id) {
        Accommodation accommodation = accommodationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        String.format("Accommodation with id %d not found!", id)));
        accommodationRepository.delete(accommodation);
        return accommodation;
    }

    @Override
    public Accommodation rent(Long id) {
        Accommodation accommodation = accommodationRepository.findByIdWithHostAndCountry(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        String.format("Accommodation with id %d not found!", id)));

        if (accommodation.getNumRooms() <= 0) {
            throw new AccommodationNotAvailableException(id);
        }

        accommodation.setNumRooms(accommodation.getNumRooms() - 1);

        if (accommodation.getNumRooms() == 0) {
            accommodation.setRented(true);
        }

        Accommodation saved = accommodationRepository.save(accommodation);

        applicationEventPublisher.publishEvent(
                new AccommodationRentedEvent(
                        saved.getId(),
                        saved.getName(),
                        saved.getNumRooms()
                )
        );

        if (saved.getNumRooms() == 0) {
            applicationEventPublisher.publishEvent(
                    new AccommodationFullyBookedEvent(
                            saved.getId(),
                            saved.getName()
                    )
            );
        }

        return saved;
    }

    @Override
    public HostStatsDto getStatsByHost(Long hostId) {
        Long total = accommodationRepository.countTotalByHost(hostId);
        Long good = accommodationRepository.countGoodByHost(hostId);
        Long bad = accommodationRepository.countBadByHost(hostId);
        Long rented = accommodationRepository.countRentedRooms(hostId);

        return new HostStatsDto(
                total != null ? total : 0,
                good != null ? good : 0,
                bad != null ? bad : 0,
                rented != null ? rented : 0
        );
    }

    @Override
    public Page<Accommodation> search(Category category, Long hostId, String countryName, Integer minRooms, Boolean available, Condition condition, Pageable pageable) {
        return accommodationRepository.search(category, hostId, countryName, minRooms, available, condition, pageable);
    }

    @Override
    public Accommodation findByIdWithHostAndCountry(Long id) {
        return accommodationRepository.findByIdWithHostAndCountry(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        String.format("Accommodation with id %d not found!", id)));
    }

    @Override
    public Page<AccommodationShortView> findAllShortProjection(Pageable pageable) {
        return accommodationRepository.findAllProjectedBy(pageable);
    }

    @Override
    public Page<AccommodationDetailsView> findAllDetailedProjection(Pageable pageable) {
        return accommodationRepository.findAllDetailedProjectedBy(pageable);
    }

    @Override
    public List<AccommodationViewProjection> findAllFromView() {
        return accommodationViewRepository.findAllProjectedBy();
    }

    @Override
    public List<AccommodationCategoryStatsProjection> findAllCategoryStats() {
        return accommodationCategoryStatsRepository.findAllProjectedBy();
    }

    @Override
    public List<PopularAccommodationDto> findTopPopularAccommodations(int limit) {
        return PopularAccommodationDto.from(
                activityLogRepository.findTopPopularAccommodations(limit)
        );
    }

    @Override
    public List<PopularHostDto> findTopPopularHosts(int limit) {
        return PopularHostDto.from(
                activityLogRepository.findTopPopularHosts(limit)
        );
    }
}