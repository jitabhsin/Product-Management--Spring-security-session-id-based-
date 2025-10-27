package com.example.demo.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CustomUserDetailsService implements UserDetailsService {
  
	@Autowired
	private UserRepository repository;
	
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException{
		com.example.demo.user.User user = repository.findByUsername(username);
	    if(user == null) {
	    	throw new UsernameNotFoundException("user not found");
	    }
	    
	    List<SimpleGrantedAuthority> authorities =new ArrayList<>();
	    authorities.add(new SimpleGrantedAuthority("ROLE_"+ user.getRole()));
	    return new User(user.getUsername() , user.getPassword() , authorities);
	}
    
}
