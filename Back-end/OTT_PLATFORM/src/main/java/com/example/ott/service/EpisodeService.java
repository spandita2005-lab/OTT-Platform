package com.example.ott.service;

import java.util.List;

import com.example.ott.entity.Episode;

import jakarta.servlet.http.HttpSession;

public interface EpisodeService {
	public void uploadEp(String catalogueId,Episode episode,HttpSession session);
	public List <Episode> showEp(String catalogueId);
	public void updateEp(String id,Episode episode,HttpSession session);
	public void deleteEp(String id,HttpSession session);
	public Episode searchEp(String catalogueId,int epno);
}
