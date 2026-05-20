package finki.ukim.emt.booking.web.controller;

import finki.ukim.emt.booking.model.dto.ActivityLogDto;
import finki.ukim.emt.booking.model.dto.PagedResponseDto;
import finki.ukim.emt.booking.service.application.ActivityLogApplicationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/activity-logs")
public class ActivityLogController {

    private final ActivityLogApplicationService activityLogApplicationService;

    public ActivityLogController(ActivityLogApplicationService activityLogApplicationService) {
        this.activityLogApplicationService = activityLogApplicationService;
    }

    @GetMapping
    public ResponseEntity<PagedResponseDto<ActivityLogDto>> findAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size
    ) {
        return ResponseEntity.ok(activityLogApplicationService.findAll(page, size));
    }
}