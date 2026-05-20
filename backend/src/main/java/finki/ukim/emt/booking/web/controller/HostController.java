package finki.ukim.emt.booking.web.controller;

import finki.ukim.emt.booking.model.dto.CreateHostDto;
import finki.ukim.emt.booking.model.dto.DisplayHostDto;
import finki.ukim.emt.booking.model.dto.HostStatsDto;
import finki.ukim.emt.booking.service.application.HostApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import finki.ukim.emt.booking.model.dto.PopularHostDto;

import java.util.List;

@RestController
@RequestMapping("api/hosts")
public class HostController {
    private final HostApplicationService hostApplicationService;

    public HostController(HostApplicationService hostApplicationService) {
        this.hostApplicationService = hostApplicationService;
    }

    @GetMapping("/popular")
    public ResponseEntity<List<PopularHostDto>> findTopPopularHosts(
            @RequestParam(defaultValue = "3") int limit
    ) {
        return ResponseEntity.ok(hostApplicationService.getTopPopularHosts(limit));
    }

    @GetMapping("/{id}/stats")
    public ResponseEntity<HostStatsDto> getStats(@PathVariable Long id) {
        return ResponseEntity.ok(hostApplicationService.getStats(id));
    }
    @GetMapping
    public ResponseEntity<List<DisplayHostDto>> findAll() {
        return ResponseEntity.ok(hostApplicationService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DisplayHostDto> findById(@PathVariable Long id) {
        return ResponseEntity.ok(hostApplicationService.findById(id));
    }

    @PostMapping("/add")
    public ResponseEntity<DisplayHostDto> create(@RequestBody @Valid CreateHostDto createHostDto) {
        return ResponseEntity.ok(hostApplicationService.create(createHostDto));
    }

    @PutMapping("/edit/{id}")
    public ResponseEntity<DisplayHostDto> update(
            @PathVariable Long id,
            @RequestBody @Valid CreateHostDto createHostDto) {
        return ResponseEntity.ok(hostApplicationService.update(id, createHostDto));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<DisplayHostDto> delete(@PathVariable Long id) {
        return ResponseEntity.ok(hostApplicationService.delete(id));
    }
}
