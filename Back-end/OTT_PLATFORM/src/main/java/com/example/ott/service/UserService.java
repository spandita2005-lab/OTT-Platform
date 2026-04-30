package com.example.ott.service;

import com.example.ott.entity.User;

import jakarta.servlet.http.HttpSession;

public interface UserService {
	public void registerUser(User user);
	public User loginUser(String username,String password,HttpSession session);
	public void logoutUser(HttpSession session);

}
