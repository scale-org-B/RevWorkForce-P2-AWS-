package com.rev.revworkforcep2.dto.request.performance;

import lombok.Data;

@Data
public class UpdateGoalProgressRequest {

    private Long goalId;

    private Integer progress;
}