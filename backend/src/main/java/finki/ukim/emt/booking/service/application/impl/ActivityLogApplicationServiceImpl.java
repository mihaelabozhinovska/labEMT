package finki.ukim.emt.booking.service.application.impl;

import finki.ukim.emt.booking.model.dto.ActivityLogDto;
import finki.ukim.emt.booking.model.dto.PagedResponseDto;
import finki.ukim.emt.booking.service.application.ActivityLogApplicationService;
import finki.ukim.emt.booking.service.domain.ActivityLogService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

@Service
public class ActivityLogApplicationServiceImpl implements ActivityLogApplicationService {

    private final ActivityLogService activityLogService;

    public ActivityLogApplicationServiceImpl(ActivityLogService activityLogService) {
        this.activityLogService = activityLogService;
    }

    @Override
    public PagedResponseDto<ActivityLogDto> findAll(int page, int size) {
        Page<ActivityLogDto> result = activityLogService.findAll(PageRequest.of(page, size))
                .map(ActivityLogDto::from);

        return PagedResponseDto.from(result);
    }
}