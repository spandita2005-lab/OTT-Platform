package com.example.ott.controller;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ott.service.StreamingService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/ott/episode")
@CrossOrigin(
		origins="http://localhost:5173",
	    allowCredentials="true"
	    )
public class StreamingController {
	@Autowired
	StreamingService stservice;
	
	@GetMapping("/play/{id}")
	public ResponseEntity <Resource> epPlay(@PathVariable String id,HttpSession session) throws IOException{
		Resource resource=stservice.playEp(id, session);
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_TYPE,"video/mp4")
				.body(resource);
	}
}
