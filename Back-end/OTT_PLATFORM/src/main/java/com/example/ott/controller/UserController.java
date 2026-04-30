package com.example.ott.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ott.entity.User;
import com.example.ott.service.UserService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/ott/user")
@CrossOrigin(
		origins="http://localhost:5173",
		allowCredentials="true"
		)
public class UserController {
	@Autowired
	UserService uservice;
	
	@PostMapping("/register")
	public String userReg(@RequestBody User user) {
		uservice.registerUser(user);
		return "Registration successful!";
	}
	
	@PostMapping("/login")
	public User userLogin(@RequestBody User user,HttpSession session) {
		User us=uservice.loginUser(user.getUsername(),user.getPassword(),session);
		return us;
	}
	
	@GetMapping("/logout")
	public String userlogout(HttpSession session) {
		uservice.logoutUser(session);
		return "Logged out successfully!";
	}
}
