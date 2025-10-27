package com.example.demo.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

// --- ADD THESE IMPORTS ---
import java.util.Map;
import java.util.stream.Collectors;
// -------------------------

@RestController
@RequestMapping("/api/auth")
public class AuthController {
	 @Autowired
	    private UserRepository userRepository;

	    @Autowired
	    private PasswordEncoder passwordEncoder;

	    @Autowired
	    private AuthenticationManager authenticationManager;
	    
	    @PostMapping("/register")
	    public String register(@RequestBody User user) {
	    	User existing = userRepository.findByUsername(user.getUsername());
	    	if(existing !=null) {
	    		return "user no";
	    	}
	    	user.setPassword(passwordEncoder.encode(user.getPassword()));
	    	if(user.getRole()==null) {
	    		user.setRole("USER");
	    	}
	    	userRepository.save(user);
	    	return "register done";
	    }

	    
	    // --- MODIFIED METHOD ---
        // Change return type from String to Map
	    @PostMapping("/login")
	    public Map<String, String> login(@RequestBody User user, HttpServletRequest request) { 
	    	Authentication auth = authenticationManager.authenticate(
	                new UsernamePasswordAuthenticationToken(user.getUsername(), user.getPassword()));

	        if (auth.isAuthenticated()) {
	            
	            SecurityContext context = SecurityContextHolder.getContext();
	            context.setAuthentication(auth);
	            
	            HttpSession session = request.getSession(true); 
	            session.setAttribute("SPRING_SECURITY_CONTEXT", context);
	            
	            // Get the first role (e.g., "ROLE_ADMIN")
                String role = auth.getAuthorities().stream()
                                  .findFirst()
                                  .map(grantedAuthority -> grantedAuthority.getAuthority())
                                  .orElse("ROLE_USER"); // Default fallback

	            // Return a Map instead of a String
	            return Map.of(
	            	"message", "Login successful",
	            	"username", auth.getName(),
	            	"role", role
	            );
	        } else {
	            // You might want to throw an exception here for a proper 401
	            return Map.of("message", "Invalid credentials");
	        }
	    }
}