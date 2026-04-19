package com.braintrainllp;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.braintrainllp.dto.request.LoginRequest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CorporateApplicationTests {

    @Autowired private MockMvc mockMvc;
    @Autowired private ObjectMapper objectMapper;

    @Test
    void contextLoads() {}

    @Test
    void healthEndpoint_returnsOk() throws Exception {
        mockMvc.perform(get("/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("healthy"));
    }

    @Test
    void companyInfo_returnsData() throws Exception {
        mockMvc.perform(get("/api/company-info"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.name").value("BrainTrain LLP"));
    }

    @Test
    void listPublicJobs_returnsOk() throws Exception {
        mockMvc.perform(get("/api/v1/jobs/public"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    void listPublishedNews_returnsOk() throws Exception {
        mockMvc.perform(get("/api/v1/news/public"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    void listTeam_returnsOk() throws Exception {
        mockMvc.perform(get("/api/v1/team"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    void listProducts_returnsOk() throws Exception {
        mockMvc.perform(get("/api/v1/products"))
                .andExpect(status().isOk());
    }

    @Test
    void listServices_returnsOk() throws Exception {
        mockMvc.perform(get("/api/v1/services"))
                .andExpect(status().isOk());
    }

    @Test
    void submitContact_returnsCreated() throws Exception {
        String body = """
            {"name":"Test User","email":"test@test.com","message":"Hello from test!"}
            """;
        mockMvc.perform(post("/api/v1/contact")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    void loginWithInvalidCreds_returnsUnauthorized() throws Exception {
        LoginRequest req = new LoginRequest();
        req.setEmail("wrong@test.com");
        req.setPassword("wrongpassword");
        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void protectedEndpoint_withoutToken_returns403() throws Exception {
        mockMvc.perform(get("/api/v1/jobs"))
                .andExpect(status().isForbidden());
    }
}
