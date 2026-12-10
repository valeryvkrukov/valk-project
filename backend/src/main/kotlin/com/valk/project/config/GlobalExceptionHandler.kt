package com.valk.project.config

import com.valk.project.dto.ApiErrorResponse
import jakarta.servlet.http.HttpServletRequest
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.web.bind.annotation.RestControllerAdvice
import org.springframework.web.servlet.resource.NoResourceFoundException
import org.springframework.web.HttpRequestMethodNotSupportedException

@RestControllerAdvice
class GlobalExceptionHandler {

    @ExceptionHandler(NoResourceFoundException::class)
    fun handleNoResourceFound(
        ex: NoResourceFoundException,
        request: HttpServletRequest
    ): ResponseEntity<ApiErrorResponse> {
        val status = HttpStatus.NOT_FOUND
        val errorResponse = ApiErrorResponse(
            status = status.value(),
            error = "Not Found",
            message = "Resource not found or API version not supported.",
            path = request.requestURI
        )
        return ResponseEntity(errorResponse, status)
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException::class)
    fun handleMethodNotSupported(
        ex: HttpRequestMethodNotSupportedException,
        request: HttpServletRequest
    ): ResponseEntity<ApiErrorResponse> {
        val status = HttpStatus.METHOD_NOT_ALLOWED
        val errorResponse = ApiErrorResponse(
            status = status.value(),
            error = "Method Not Allowed",
            message = "Methof ${ex.method} is not supported for the specified resource.",
            path = request.requestURI
        )
        return ResponseEntity(errorResponse, status)
    }

    @ExceptionHandler(Exception::class)
    fun handleAllExceptions(
        ex: Exception,
        request: HttpServletRequest
    ): ResponseEntity<ApiErrorResponse> {
        val status = HttpStatus.INTERNAL_SERVER_ERROR
        val errorResponse = ApiErrorResponse(
            status = status.value(),
            error = "Internal Server Error",
            message = ex.localizedMessage ?: "An unexpected error occurred on the server.",
            path = request.requestURI
        )
        return ResponseEntity(errorResponse, status)
    }
}