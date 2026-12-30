package com.wipro.talentnext.gateway.filter;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

@Component
public class LoggingGlobalFilter implements GlobalFilter, Ordered {

    private static final Logger log = LoggerFactory.getLogger(LoggingGlobalFilter.class);

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        String method = exchange.getRequest().getMethod().name();
        String path = exchange.getRequest().getURI().getPath();
        log.info("[API Gateway] Incoming request: {} {}", method, path);

        // Add response header so Gateway-routed responses are visibly distinguishable from direct service calls
        exchange.getResponse().getHeaders().add("X-Gateway-Routed", "true");
        exchange.getResponse().getHeaders().add("X-Gateway-Service", "api-gateway");

        return chain.filter(exchange).then(Mono.fromRunnable(() ->
                log.info("[API Gateway] Completed {} {} -> HTTP {}",
                        method, path, exchange.getResponse().getStatusCode())
        ));
    }

    @Override
    public int getOrder() {
        return -1;
    }
}
