package com.braintrainllp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class CorporateApplication {
    public static void main(String[] args) {
        SpringApplication.run(CorporateApplication.class, args);
    }
}
