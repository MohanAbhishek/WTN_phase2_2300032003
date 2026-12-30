package com.eventplatform.auth.config;

import com.eventplatform.auth.dto.ApiErrorResponse;
import com.eventplatform.auth.exception.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

@RestControllerAdvice
@RequestMapping("/api")
public class GlobalExceptionHandler {

    @ExceptionHandler(value = {DuplicateEmailException.class, DuplicateUserException.class})
    public ResponseEntity<ApiErrorResponse> handleDuplicateException(DuplicateEmailException ex) {
        return ResponseEntity
                .status(HttpStatus.CONFLICT)
                .body(ApiErrorResponse.of(HttpStatus.CONFLICT.value(), "Conflict", ex.getMessage(), "/api/auth/register"));
    }

    @ExceptionHandler(value = {BadCredentialsException.class, InvalidCredentialsException.class})
    public ResponseEntity<ApiErrorResponse> handleBadCredentialsException(RuntimeException ex) {
        return ResponseEntity
                .status(HttpStatus.UNAUTHORIZED)
                .body(ApiErrorResponse.of(HttpStatus.UNAUTHORIZED.value(), "Unauthorized", ex.getMessage(), "/api/auth/login"));
    }

    @ExceptionHandler(value = {AccountDeactivatedException.class})
    public ResponseEntity<ApiErrorResponse> handleDeactivatedAccount(AccountDeactivatedException ex) {
        return ResponseEntity
                .status(HttpStatus.FORBIDDEN)
                .body(ApiErrorResponse.of(HttpStatus.FORBIDDEN.value(), "Forbidden", ex.getMessage(), "/api/auth/login"));
    }

    @ExceptionHandler(value = {UserNotFoundException.class})
    public ResponseEntity<ApiErrorResponse> handleUserNotFound(UserNotFoundException ex) {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(ApiErrorResponse.of(HttpStatus.NOT_FOUND.value(), "Not Found", ex.getMessage(), "/api/auth/users/{id}"));
    }

    @ExceptionHandler(value = {ForbiddenException.class})
    public ResponseEntity<ApiErrorResponse> handleForbiddenException(ForbiddenException ex) {
        return ResponseEntity
                .status(HttpStatus.FORBIDDEN)
                .body(ApiErrorResponse.of(HttpStatus.FORBIDDEN.value(), "Forbidden", ex.getMessage(), "/api/organizers/profile"));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiErrorResponse> handleValidationExceptions(MethodArgumentNotValidException ex) {
        String errorMsg = ex.getBindingResult().getFieldErrors().stream()
                .map(e -> e.getField() + ": " + e.getDefaultMessage())
                .reduce("", (a, b) -> a + "; " + b);
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(ApiErrorResponse.of(HttpStatus.BAD_REQUEST.value(), "Bad Request", errorMsg, "/api/auth/register"));
    }

    @ExceptionHandler(value = {Exception.class})
    public ResponseEntity<ApiErrorResponse> handleGenericException(Exception ex) {
        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiErrorResponse.of(HttpStatus.INTERNAL_SERVER_ERROR.value(), "Internal Server Error",
                        "An unexpected error occurred: " + ex.getMessage(), "/api"));
    }
}