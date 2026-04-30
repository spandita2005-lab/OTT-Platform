package com.example.ott.service;

import java.util.List;

import com.example.ott.entity.Catalogue;

import jakarta.servlet.http.HttpSession;

public interface WatchListService {
	public void toWatchHistory(String episodeId,HttpSession session);
	public List <Catalogue> getWatchHistory(HttpSession session);
}
