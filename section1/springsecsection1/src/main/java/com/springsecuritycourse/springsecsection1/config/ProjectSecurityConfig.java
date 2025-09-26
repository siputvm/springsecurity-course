package com.springsecuritycourse.springsecsection1.config;

import com.springsecuritycourse.springsecsection1.exceptionhandling.CustomAccessDeniedHandler;
import com.springsecuritycourse.springsecsection1.filter.CsrfCookieFilter;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.www.BasicAuthenticationFilter;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.security.web.csrf.CsrfTokenRequestAttributeHandler;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;

import java.util.Collections;

@Profile("!prod")
@Configuration
public class ProjectSecurityConfig {
    /*
        @Value("${spring.security.oauth2.resourceserver.opaque.introspection-uri}")
        String introspectionUri;

        @Value("${spring.security.oauth2.resourceserver.opaque.introspection-client-id}")
        String clientId;

        @Value("${spring.security.oauth2.resourceserver.opaque.introspection-client-secret}")
        String clientSecret;
    */
    @Bean
    SecurityFilterChain defaultSecurityFilterChain(HttpSecurity http) throws Exception {

        final JwtAuthenticationConverter jwtAuthenticationConverter = new JwtAuthenticationConverter();
        jwtAuthenticationConverter.setJwtGrantedAuthoritiesConverter(new KeycloakRoleConverter());

        CsrfTokenRequestAttributeHandler csrfTokenRequestAttributeHandler = new CsrfTokenRequestAttributeHandler();

        //http.securityContext(contextConfig -> contextConfig.requireExplicitSave(false));

        http.cors(corsConfig -> corsConfig.configurationSource(new CorsConfigurationSource() {
                    @Override
                    public CorsConfiguration getCorsConfiguration(HttpServletRequest request) {
                        CorsConfiguration corsConfiguration = new CorsConfiguration();
                        corsConfiguration.setAllowedOrigins(Collections.singletonList("http://localhost:4200/"));
                        corsConfiguration.setAllowedMethods(Collections.singletonList("*"));
                        corsConfiguration.setAllowCredentials(true);
                        corsConfiguration.setAllowedHeaders(Collections.singletonList("*"));
                        corsConfiguration.setExposedHeaders(Collections.singletonList("Authorization"));
                        corsConfiguration.setMaxAge(3600L);
                        return corsConfiguration;
                    }
                }))

                //.sessionManagement(sm->sm.maximumSessions(3).maxSessionsPreventsLogin(true))
                .sessionManagement(sessionConfig -> sessionConfig.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .csrf(csrfConfig ->
                        csrfConfig.
                                csrfTokenRequestHandler(csrfTokenRequestAttributeHandler)
                                .ignoringRequestMatchers("/contact", "/register", "/user").
                                csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse())

                )
                .addFilterAfter(new CsrfCookieFilter(), BasicAuthenticationFilter.class)
                //.addFilterBefore(new RequestValidationBeforeFilter(), BasicAuthenticationFilter.class)
                //.addFilterAfter(new JWTTokenGeneratorFilter(), BasicAuthenticationFilter.class)
                //.addFilterBefore(new JWTValidatorFilter(), BasicAuthenticationFilter.class)
                .requiresChannel(rcc -> rcc.anyRequest().requiresInsecure()).
                //.csrf(AbstractHttpConfigurer::disable).
                        authorizeHttpRequests(
                        (requests) -> requests
                                /*
                                .requestMatchers("/myAccount").hasAuthority("VIEWACCOUNT")
                                .requestMatchers("/myBalance").hasAnyAuthority("VIEWBALANCE", "VIEWACCOUNT")
                                .requestMatchers("/myLoans").hasAuthority("VIEWLOANS")
                                .requestMatchers("/myCards").hasAuthority("VIEWCARDS")
                                */

                                .requestMatchers("/myAccount").hasRole("USER")
                                .requestMatchers("/myBalance").hasAnyRole("USER", "ADMIN")
                                .requestMatchers("/myLoans").authenticated()
                                .requestMatchers("/myCards").hasAnyRole("USER")

                                .requestMatchers("/user").authenticated()
                                //.requestMatchers("/myAccount", "/myBalance", "/myLoans", "/myCars").authenticated()
                                //.requestMatchers("/notices", "/contact", "/register", "/error", "/user", "/apiLogin").permitAll()
                                .requestMatchers("/notices", "/contact", "/register", "/error", "/user").permitAll()

                );
        //http.formLogin(withDefaults());
        //http.httpBasic(hbc -> hbc.authenticationEntryPoint(new CustomBasicAuthenticationEntryPoint()));
        http.oauth2ResourceServer(oauth2 -> oauth2.jwt(jwt -> jwt.jwtAuthenticationConverter(jwtAuthenticationConverter)));

        //http.oauth2ResourceServer(oauth2 -> oauth2.opaqueToken(opaqueTokenConfigurer -> opaqueTokenConfigurer.authenticationConverter(new KeycloakOpaqueRoleConverter()).introspectionUri(this.introspectionUri)
        //.introspectionClientCredentials(this.clientId, this.clientSecret)));

        http.exceptionHandling(h -> h.accessDeniedHandler(new CustomAccessDeniedHandler()));
        return http.build();
    }

    /*
    @Bean
    public UserDetailsService userDetailsService(DataSource dataSource) {
        UserDetails user = User.withUsername("user").password("{noop}DqjZiVFUKBUOjs2UQf9YI6OSX1").authorities("read").build();
        UserDetails admin = User.withUsername("admin").password("{bcrypt}$2a$12$HAadEn3QXBscG80GcoBHQ.MmvCni75zHBWu.FNpijk003lEJA4q.e").authorities("admin").build();
        return new InMemoryUserDetailsManager(user, admin);

        return new JdbcUserDetailsManager(dataSource);
    }
 */

    /*

       @Bean
    public PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();
    }


    @Bean
    public CompromisedPasswordChecker compromisedPasswordChecker() {
        return new HaveIBeenPwnedRestApiPasswordChecker();
    }*/

    /*
    @Bean
    public AuthenticationManager authenticationManager(UserDetailsService userDetailsService, PasswordEncoder passwordEncoder) throws Exception {
        BackUsernameAndPwdAuthenticationProvider backUsernameAndPwdAuthenticationProvider
                = new BackUsernameAndPwdAuthenticationProvider(
                (BankUserDetailService) userDetailsService, passwordEncoder);
        ProviderManager providerManager = new ProviderManager(backUsernameAndPwdAuthenticationProvider);
        providerManager.setEraseCredentialsAfterAuthentication(false);
        return providerManager;
    }*/


}
