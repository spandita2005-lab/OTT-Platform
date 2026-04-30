package com.example.ott.service.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.ott.entity.User;
import com.example.ott.repository.UserRepository;
import com.example.ott.service.UserService;

import jakarta.servlet.http.HttpSession;

@Service
public class UserServiceImpl implements UserService {
	@Autowired
	UserRepository urepo;

	public void registerUser(User user) {
		urepo.save(user);
		}

	public User loginUser(String username, String password, HttpSession session) {
		User user=urepo.findByUsername(username).orElseThrow(()->new RuntimeException("User not found !"));
		if(!user.getPassword().equals(password)) {
			throw new RuntimeException("Password mismatch!");
		}
		session.setAttribute("userid", user.getId());
		session.setAttribute("username", user.getUsername());
		session.setAttribute("userpassword", user.getPassword());
		session.setAttribute("userrole", user.getRole());
		return user;
	}

	public void logoutUser(HttpSession session) {
		session.invalidate();
	}
}
