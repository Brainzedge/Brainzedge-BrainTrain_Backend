package com.brainztalks.mvp.dto.request;
import com.brainztalks.mvp.enums.ModuleCategory;
import jakarta.validation.constraints.*;
import lombok.*;
import java.util.List;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ReusableModuleRequest {
    @NotBlank public String name;
    public String description, version, githubUrl, documentationUrl, sourceProjectId;
    public ModuleCategory category;
    public List<String> tags;
    public boolean published;
}
