package com.example.ott.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.ott.entity.Episode;
import com.example.ott.service.EpisodeService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/ott/episode")
@CrossOrigin(
		origins="http://localhost:5173",
		allowCredentials="true"
		)
public class EpisodeController {
	@Autowired
	EpisodeService eservice;
	
	@PostMapping("/upload/{catalogueId}")
	public String epUpload(@PathVariable String catalogueId,@RequestBody Episode episode,HttpSession session) {
		eservice.uploadEp(catalogueId,episode,session);
		return "Episode uploaded!";	
	}
	
	@GetMapping("/show/{catalogueId}")
	public List <Episode> epView(@PathVariable String catalogueId){
		return eservice.showEp(catalogueId);
	}
	
	@PutMapping("/update/{id}")
	public String epUpdate(@PathVariable String id,@RequestBody Episode episode,HttpSession session) {
		eservice.updateEp(id, episode, session);
		return "Episode updated!";
	}
	
	@DeleteMapping("/delete/{id}")
	public String epDelete(@PathVariable String id,HttpSession session) {
		eservice.deleteEp(id, session);
		return "Episode deleted!";
	}
	
	@GetMapping("/search/{catalogueId}")
	public Episode epSearch(@PathVariable String catalogueId,@RequestParam int epno) {
		return eservice.searchEp(catalogueId,epno);
	}
}
