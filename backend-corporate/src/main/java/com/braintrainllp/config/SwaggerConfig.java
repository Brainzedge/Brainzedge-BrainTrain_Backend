package com.braintrainllp.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI openAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("BrainTrain LLP Corporate API")
                        .description("Corporate Platform API for BrainTrain LLP — Jobs, News, Contact, Team, Products & Services")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("BrainTrain LLP")
                                .email("hello@braintrainllp.in")
                                .url("https://braintrainllp.in"))
                        .license(new License()
                                .name("© 2024 BrainTrain LLP")
                                .url("https://braintrainllp.in")))
                .servers(List.of(
                        new Server()
                                .url("http://localhost:8080")
                                .description("Local Development"),
                        new Server()
                                .url("https://braintrainllp.in")
                                .description("Production")
                ));
    }
}
