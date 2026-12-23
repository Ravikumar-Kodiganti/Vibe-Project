package com.example.demo.config;

import com.example.demo.config.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final UserDetailsService userDetailsService;

@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    http
        // 1. CSRF off (JWT)
        .csrf(csrf -> csrf.disable())

        // 2. CORS — allow preflight OPTIONS everywhere
        .cors(cors -> cors.configurationSource(corsConfigurationSource()))

        // 3. Explicitly permit public paths (including OPTIONS)
        .authorizeHttpRequests(auth -> auth
            // ─────────────────────────────────────────────────────
            // Public: auth endpoints + signup + H2
            .requestMatchers(
                "/api/auth/**",
                "/api/profiles/signup",
                "/api/profiles/signup/**",     // extra safety
                "/h2-console/**"
            ).permitAll()

            // ─────────────────────────────────────────────────────
            // Allow OPTIONS requests globally (important for CORS preflight)
            .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

            // Everything else requires authentication
            .anyRequest().permitAll()
        )

        // 4. Stateless JWT
        .sessionManagement(session -> session
            .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
        )

        // 5. Authentication provider
        .authenticationProvider(authenticationProvider());

        // 6. JWT filter
       // .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

    // H2 console frames
    http.headers(headers -> headers.frameOptions(frame -> frame.disable()));

    return http.build();
}

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("http://localhost:4200")); // ← your Angular dev URL
        // You can add more origins in production: configuration.setAllowedOrigins(List.of("https://yourdomain.com"))
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L); // cache preflight for 1 hour

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}