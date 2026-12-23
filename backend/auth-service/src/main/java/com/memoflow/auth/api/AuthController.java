package com.memoflow.auth.api;

import io.micronaut.http.HttpResponse;
import io.micronaut.http.annotation.*;
import java.util.Map;

@Controller("/api/auth")
public class AuthController {

    @Post("/register")
    public HttpResponse<Map<String, String>> register(@Body RegisterRequest request) {
        // TODO: validar entrada, persistir usuário e armazenar senha com BCrypt.
        return HttpResponse.created(Map.of(
            "message", "Endpoint inicial criado. Implemente persistência e hash de senha.",
            "email", request.email()
        ));
    }

    @Post("/login")
    public HttpResponse<Map<String, String>> login(@Body LoginRequest request) {
        // TODO: autenticar credenciais e emitir JWT assinado.
        return HttpResponse.ok(Map.of(
            "message", "Endpoint demonstrativo. JWT ainda não implementado.",
            "email", request.email()
        ));
    }

    public record RegisterRequest(String name, String email, String password) {}
    public record LoginRequest(String email, String password) {}
}
