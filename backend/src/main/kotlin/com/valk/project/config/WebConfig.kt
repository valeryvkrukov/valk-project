package com.valk.project.config

import org.springframework.context.annotation.Configuration
import org.springframework.web.servlet.config.annotation.CorsRegistry
import org.springframework.web.servlet.config.annotation.EnableWebMvc
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer

@Configuration
@EnableWebMvc
class WebConfig : WebMvcConfigurer {

    override fun addCorsMappings(registry: CorsRegistry) {
        registry.addMapping("/api/**")
            .allowedOrigins(
                "http://localhost:3000", // Host-app
                "http://localhost:3001", // MFE 1 (for ex. Auth)
                "http://localhost:3002" // MFE 2 (for ex. Dashboard)
            )
            .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")
            .allowedHeaders("Origin", "Content-Type", "Accept", "Authorization", "X-API-Version")
            .exposedHeaders("X-API-Version")
            .allowCredentials(true)
            .maxAge(3600)
    }
}