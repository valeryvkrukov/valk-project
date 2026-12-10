package com.valk.project.config

import org.springframework.context.annotation.Configuration
import org.springframework.web.servlet.config.annotation.EnableWebMvc
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer
import org.springframework.web.servlet.config.annotation.VersioningConfigurer

@Configuration
@EnableWebMvc
class WebConfig : WebMvcConfigurer {
    override fun configureVersioning(configurer: VersioningConfigurer) {
        configurer.header("X-API-Version")
            .defaultVersion("1.0")
            .supportedVersions("1.0", "2.0")
            .enabled(true)
    }

    override fun addCorsMappings(registry: CorsRegistry) {
        registry.addMapping("/api/**")
            .allowedOrigins(
                "http://localhost:3000", // Host-app
                "http://localhost:3001", // MFE 1 (for ex. Auth)
                "http://localhost:3002" // MFE 2 (for ex. Dashboard)
            )
            .exposedHeaders("X-API-Version")
            .allowedHeaders(true)
            .allowCredentials(true)
            .maxAge(3600)
    }
}