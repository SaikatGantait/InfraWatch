package com.infrawatch;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class InfraWatchApplication {

    public static void main(String[] args) {
        SpringApplication.run(InfraWatchApplication.class, args);
        System.out.println("íº€ InfraWatch backend started successfully...");
    }
}
