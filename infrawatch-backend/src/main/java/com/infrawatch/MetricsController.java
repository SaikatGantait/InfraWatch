package com.infrawatch.controller;

import com.infrawatch.model.Metric;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MetricsController {

    @GetMapping("/api/health")
    public String health() {
        return "InfraWatch backend is running ✅";
    }

    @MessageMapping("/hello")
    @SendTo("/topic/metrics")
    public Metric sendTestMetric() {
        return new Metric(45.5, 60.3, 72.9, System.currentTimeMillis());
    }
}
