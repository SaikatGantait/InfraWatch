package com.infrawatch.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Metric {
    private double cpuUsage;
    private double memoryUsage;
    private double diskUsage;
    private long timestamp;
}

