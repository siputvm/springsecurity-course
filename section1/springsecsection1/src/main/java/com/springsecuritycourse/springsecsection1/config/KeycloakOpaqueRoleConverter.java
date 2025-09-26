package com.springsecuritycourse.springsecsection1.config;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.core.OAuth2AuthenticatedPrincipal;
import org.springframework.security.oauth2.server.resource.introspection.OpaqueTokenAuthenticationConverter;

import java.util.Collection;
import java.util.Collections;
import java.util.Map;

public class KeycloakOpaqueRoleConverter implements OpaqueTokenAuthenticationConverter {

    @Override
    public Authentication convert(String introspectedToken, OAuth2AuthenticatedPrincipal authenticatedPrincipal) {

        String username = authenticatedPrincipal.getAttribute("preferred_username");
        Map<String, Object> realmAccess = authenticatedPrincipal.getAttribute("realm_access");
        Collection<GrantedAuthority> roles = realmAccess != null && realmAccess.containsKey("roles") ?
                ((Collection<String>) realmAccess.get("roles")).stream()
                        .map(role -> (GrantedAuthority) () -> "ROLE_" + role)
                        .toList() :
                Collections.emptyList();
        return new UsernamePasswordAuthenticationToken(username, null, roles);
    }
}
