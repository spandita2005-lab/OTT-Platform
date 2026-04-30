package com.example.ott.service.serviceimpl;

import java.net.MalformedURLException;
import java.nio.file.Path;
import java.nio.file.Paths;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;

import com.example.ott.entity.Episode;
import com.example.ott.repository.EpisodeRepository;
import com.example.ott.service.StreamingService;
import com.example.ott.service.WatchListService;

import jakarta.servlet.http.HttpSession;

@Service
public class StreamingServiceImpl implements StreamingService {
	@Autowired
	EpisodeRepository erepo;
	
	@Autowired 
	WatchListService wlservice; 
	
	private String videoDirectory="G:/Java with Springboot/OTT Platform/Episode/";

	public Resource playEp(String id, HttpSession session) throws MalformedURLException {
		if(session.getAttribute("username")==null) {
			throw new RuntimeException("Login to watch!");
		}
		wlservice.toWatchHistory(id,session);
		Episode episode=erepo.findById(id).orElseThrow(()->new RuntimeException("Episode not found!"));
		Path path=Paths.get(videoDirectory+episode.getUrl());
		Resource resource=new UrlResource(path.toUri());
		if(!resource.exists()) {
			throw new RuntimeException("Episode can't be played!");
		}
		return resource;
	}
}
