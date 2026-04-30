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

import com.example.ott.entity.Catalogue;
import com.example.ott.service.CatalogueService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/ott/catalogue")
@CrossOrigin(
		origins="http://localhost:5173",
		allowCredentials="true"
		)
public class CatalogueController {
	@Autowired
	CatalogueService cservice;
	
	@PostMapping("/upload")
	public String showUpload(@RequestBody Catalogue show,HttpSession session) {
		cservice.uploadShow(show,session);
		return "Show uploaded!";
	}
	
	@PutMapping("/update/{id}")
	public String showUpdate(@PathVariable String id,@RequestBody Catalogue show,HttpSession session) {
		cservice.updateShow(id,show,session);
		return "Show updated!";
	}
	
	@DeleteMapping("/remove/{id}")
	public String showRemove(@PathVariable String id,HttpSession session) {
		cservice.removeShow(id, session);
		return "Show removed!";
	}
	
	@GetMapping("/view")
	public List <Catalogue> showView(){
		return cservice.viewShow();
	}
	
	@GetMapping("/search")
	public List <Catalogue> showSearch(@RequestParam String name){
		return cservice.searchShow(name);
	}
	
	@GetMapping("/view/{id}")
	public Catalogue showDetails(@PathVariable String id) {
		return cservice.getShowDetails(id);
	}
}
