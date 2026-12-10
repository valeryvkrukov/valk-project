package com.valk.project.controller

import com.valk.project.config.JwtTokenProvider
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/auth")
class AuthController(private val jwtTokenProvider: JwtTokenProvider) {

    @PostMapping("/login")
    fun login(@RequestBody credentials: Map<String, String>): ResponseEntity<Map<String, String>> {
        val username = credentials["username"]
        val password = credentials["password"]

        // Simplified mock-checking (will be replaced with DB request)
        return if (username == "admin" && password == "admin123") {
            val token = jwtTokenProvider.createToken(username, "ADMIN")

            ResponseEntity.ok(mapOf<String, String>(
                "token" to token,
                "username" to username
            ))
        } else {
            ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(mapOf("error" to "Bad username or password"))
        }
    }
}