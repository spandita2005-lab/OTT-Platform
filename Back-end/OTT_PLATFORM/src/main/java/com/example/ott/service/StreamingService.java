package com.example.ott.service;

import java.net.MalformedURLException;

import org.springframework.core.io.Resource;

import jakarta.servlet.http.HttpSession;

public interface StreamingService {
	public Resource playEp(String id,HttpSession session) throws MalformedURLException;
}
