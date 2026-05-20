package finki.ukim.emt.booking.service.application;

import finki.ukim.emt.booking.model.dto.ActivityLogDto;
import finki.ukim.emt.booking.model.dto.PagedResponseDto;

public interface ActivityLogApplicationService {
    PagedResponseDto<ActivityLogDto> findAll(int page, int size);
}