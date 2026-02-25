package com.orderflow.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PublicStatsResponse {
    private long totalUsers;
    private long totalDepartments;
    private long totalServices;
    private long totalRequests;
}
