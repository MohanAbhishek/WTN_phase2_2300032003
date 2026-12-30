package com.eventplatform.gateway.filter;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.eventplatform.gateway.security.JwtUtil;
import io.jsonwebtoken.Claims;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.core.io.buffer.DataBuffer;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.List;
import java.util.regex.Pattern;

@Component
public class JwtAuthenticationFilter implements GlobalFilter, Ordered {

    private static final List<String> PUBLIC_POST_PATHS = Arrays.asList(
            "/api/auth/register",
            "/api/auth/login"
    );

    // Public organizer profile lookup by numeric id (e.g. GET /api/organizers/3)
    private static final Pattern PUBLIC_ORGANIZER_PATH = Pattern.compile("^/api/organizers/\\d+$");

    // The organizer's own events endpoint must always require a valid JWT
    private static final String PROTECTED_EVENTS_ORGANIZER_PATH = "/api/events/organizer/me";

    private final JwtUtil jwtUtil;
    private final ObjectMapper objectMapper;

    public JwtAuthenticationFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
        this.objectMapper = new ObjectMapper();
    }

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();
        String path = request.getURI().getPath();
        String method = request.getMethod().name();

        // Allow public POST endpoints: register and login
        if ("POST".equalsIgnoreCase(method)) {
            for (String publicPath : PUBLIC_POST_PATHS) {
                if (path.equals(publicPath)) {
                    return chain.filter(exchange);
                }
            }
        }

        if ("GET".equalsIgnoreCase(method)) {
            // /api/events/** is public EXCEPT /api/events/organizer/me
            if (path.startsWith("/api/events") && !path.equals(PROTECTED_EVENTS_ORGANIZER_PATH)) {
                return chain.filter(exchange);
            }
            // /api/categories/** is public
            if (path.startsWith("/api/categories")) {
                return chain.filter(exchange);
            }
            // GET /api/organizers/{numericId} is public so public event pages can load
            // organizer details, while /api/organizers/profile/me stays protected
            if (PUBLIC_ORGANIZER_PATH.matcher(path).matches()) {
                return chain.filter(exchange);
            }
        }

        // Validate JWT token on all protected routes
        if (!request.getHeaders().containsKey(HttpHeaders.AUTHORIZATION)) {
            return onError(exchange, "Missing Authorization header", HttpStatus.UNAUTHORIZED);
        }

        String authHeader = request.getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return onError(exchange, "Invalid Authorization header format", HttpStatus.UNAUTHORIZED);
        }

        String token = authHeader.substring(7);
        if (!jwtUtil.validateToken(token)) {
            return onError(exchange, "Invalid or expired JWT token", HttpStatus.UNAUTHORIZED);
        }

        // Extract claims and inject headers for downstream microservices
        Claims claims = jwtUtil.extractAllClaims(token);
        String userId = String.valueOf(claims.get("userId"));
        String email = String.valueOf(claims.get("email"));
        String role = String.valueOf(claims.get("role"));

        ServerHttpRequest modifiedRequest = request.mutate()
                .header("X-User-Id", userId)
                .header("X-User-Email", email)
                .header("X-User-Role", role)
                .build();

        return chain.filter(exchange.mutate().request(modifiedRequest).build());
    }

    private Mono<Void> onError(ServerWebExchange exchange, String message, HttpStatus status) {
        ServerHttpResponse response = exchange.getResponse();
        response.setStatusCode(status);
        response.getHeaders().setContentType(MediaType.APPLICATION_JSON);

        String errorResponseJson = String.format(
                "{\"success\":false,\"status\":%d,\"error\":\"Unauthorized\",\"message\":\"%s\",\"timestamp\":\"2026-12-30T00:00:00Z\"}",
                status.value(), message
        );

        byte[] bytes = errorResponseJson.getBytes(StandardCharsets.UTF_8);
        DataBuffer buffer = response.bufferFactory().wrap(bytes);
        return response.writeWith(Mono.just(buffer));
    }

    @Override
    public int getOrder() {
        return -100;
    }
}
