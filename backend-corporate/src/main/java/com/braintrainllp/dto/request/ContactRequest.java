package com.braintrainllp.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContactRequest {
    @NotBlank public String name;
    @Email @NotBlank public String email;
    public String phone, subject;
    @NotBlank public String message;
}
