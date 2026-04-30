package com.example.ott.service;

import java.util.List;

import com.example.ott.entity.Catalogue;

import jakarta.servlet.http.HttpSession;

public interface CatalogueService {
	public void uploadShow(Catalogue show,HttpSession session);
	public void updateShow(String id,Catalogue show,HttpSession session);
	public void removeShow(String id,HttpSession session);
	public List <Catalogue> viewShow();
	public List <Catalogue> searchShow(String name);
	public Catalogue getShowDetails(String id);
}
