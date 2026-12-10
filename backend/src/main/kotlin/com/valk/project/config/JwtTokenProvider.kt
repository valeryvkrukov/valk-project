package com.valk.project.config

import com.auth0.jwt.JWT
import com.auth0.jwt.algorithms.Algorithm
import com.auth0.jwt.interfaces.DecodedJWT
import org.springframework.stereotype.Component
import java.util.*

@Component
class JwtTokenProvider {
    private val secretKey = "super-secret-key-for-valk-project-monorepo-security"
    private val algorithm = Algorithm.HMAC256(secretKey)

    fun createToken(username: String, role: String): String {
        val now = Date()
        val validity = Date(now.time + 3600000 * 24)

        return JWT.create()
            .withSubject(username)
            .withClaim("role", role)
            .withIssuedAt(now)
            .withExpiresAt(validity)
            .sign(algorithm)
    }

    fun validateAndDecodeToken(token: String): DecodedJWT? {
        return try {
            val verifier = JWT.require(algorithm).build()
            verifier.verify(token)
        } catch (e: Exception) {
            null
        }
    }
}