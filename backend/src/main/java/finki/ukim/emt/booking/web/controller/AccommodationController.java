package finki.ukim.emt.booking.web.controller;

import finki.ukim.emt.booking.model.dto.CreateAccommodationDto;
import finki.ukim.emt.booking.model.dto.DisplayAccommodationDto;
import finki.ukim.emt.booking.model.dto.PagedResponseDto;
import finki.ukim.emt.booking.model.enums.Category;
import finki.ukim.emt.booking.model.enums.Condition;
import finki.ukim.emt.booking.model.projection.AccommodationCategoryStatsProjection;
import finki.ukim.emt.booking.model.projection.AccommodationDetailsView;
import finki.ukim.emt.booking.model.projection.AccommodationShortView;
import finki.ukim.emt.booking.model.projection.AccommodationViewProjection;
import finki.ukim.emt.booking.service.application.AccommodationApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import finki.ukim.emt.booking.model.dto.PopularAccommodationDto;

import java.util.List;

@RestController
@RequestMapping("api/accommodations")
public class AccommodationController {
    private final AccommodationApplicationService accommodationApplicationService;

    public AccommodationController(AccommodationApplicationService accommodationApplicationService) {
        this.accommodationApplicationService = accommodationApplicationService;
    }

    @GetMapping
    public ResponseEntity<List<DisplayAccommodationDto>> findAll() {
        return ResponseEntity.ok(accommodationApplicationService.findAll());
    }

    @GetMapping("/search")
    public ResponseEntity<PagedResponseDto<DisplayAccommodationDto>> search(
            @RequestParam(required = false) Category category,
            @RequestParam(required = false) Long hostId,
            @RequestParam(required = false) String countryName,
            @RequestParam(required = false) Integer minRooms,
            @RequestParam(required = false) Boolean available,
            @RequestParam(required = false) Condition condition,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc") String direction
    ) {
        return ResponseEntity.ok(
                accommodationApplicationService.search(category, hostId, countryName, minRooms, available, condition, page, size, sortBy, direction)
        );
    }

    @GetMapping("/projection/short")
    public ResponseEntity<PagedResponseDto<AccommodationShortView>> shortProjection(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size
    ) {
        return ResponseEntity.ok(accommodationApplicationService.findAllShortProjection(page, size));
    }

    @GetMapping("/projection/details")
    public ResponseEntity<PagedResponseDto<AccommodationDetailsView>> detailedProjection(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size
    ) {
        return ResponseEntity.ok(accommodationApplicationService.findAllDetailedProjection(page, size));
    }

    @GetMapping("/view")
    public ResponseEntity<List<AccommodationViewProjection>> fromView() {
        return ResponseEntity.ok(accommodationApplicationService.findAllFromView());
    }

    @GetMapping("/stats/materialized")
    public ResponseEntity<List<AccommodationCategoryStatsProjection>> categoryStats() {
        return ResponseEntity.ok(accommodationApplicationService.findAllCategoryStats());
    }

    @GetMapping("/rented/{rented}")
    public ResponseEntity<List<DisplayAccommodationDto>> findAllByRented(@PathVariable Boolean rented) {
        return ResponseEntity.ok(accommodationApplicationService.findAllByRented(rented));
    }

    @GetMapping("/{id}")
    public ResponseEntity<DisplayAccommodationDto> findById(@PathVariable Long id) {
        return ResponseEntity.ok(accommodationApplicationService.findById(id));
    }

    @PostMapping("/add")
    public ResponseEntity<DisplayAccommodationDto> create(@RequestBody @Valid CreateAccommodationDto createAccommodationDto) {
        return ResponseEntity.ok(accommodationApplicationService.create(createAccommodationDto));
    }

    @PutMapping("/edit/{id}")
    public ResponseEntity<DisplayAccommodationDto> update(
            @PathVariable Long id,
            @RequestBody @Valid CreateAccommodationDto createAccommodationDto) {
        return ResponseEntity.ok(accommodationApplicationService.update(id, createAccommodationDto));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<DisplayAccommodationDto> delete(@PathVariable Long id) {
        return ResponseEntity.ok(accommodationApplicationService.delete(id));
    }

    @PostMapping("/rent/{id}")
    public ResponseEntity<DisplayAccommodationDto> rent(@PathVariable Long id) {
        return ResponseEntity.ok(accommodationApplicationService.rent(id));
    }

    @GetMapping("/popular")
    public ResponseEntity<List<PopularAccommodationDto>> findTopPopularAccommodations(
            @RequestParam(defaultValue = "3") int limit
    ) {
        return ResponseEntity.ok(accommodationApplicationService.findTopPopularAccommodations(limit));
    }
}