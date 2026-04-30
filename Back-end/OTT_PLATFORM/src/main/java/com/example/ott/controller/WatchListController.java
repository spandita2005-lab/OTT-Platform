package com.example.ott.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ott.entity.Catalogue;
import com.example.ott.service.WatchListService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/ott/watch")
@CrossOrigin(
		origins="http://localhost:5173",
		allowCredentials="true"
		)
public class WatchListController {
	@Autowired
	WatchListService wlservice;

	@GetMapping("/list")
	public List <Catalogue> watchedShows(HttpSession session){
		return wlservice.getWatchHistory(session);
	}
}
