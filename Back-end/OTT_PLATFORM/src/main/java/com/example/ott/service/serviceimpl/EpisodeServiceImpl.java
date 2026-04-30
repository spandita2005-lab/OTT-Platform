package com.example.ott.service.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.ott.entity.Catalogue;
import com.example.ott.entity.Episode;
import com.example.ott.repository.CatalogueRepository;
import com.example.ott.repository.EpisodeRepository;
import com.example.ott.service.EpisodeService;

import jakarta.servlet.http.HttpSession;

@Service
public class EpisodeServiceImpl implements EpisodeService {
	@Autowired
	EpisodeRepository erepo;
	
	@Autowired
	CatalogueRepository crepo;
	
	private void checkAdmin(HttpSession session) {
		String role=(String)session.getAttribute("userrole");
		if(role==null||!role.equals("admin")) {
			throw new RuntimeException("Access denied!");
		}
	}
	
	public void uploadEp(String catalogueId,Episode episode, HttpSession session) {
		checkAdmin(session);
		Catalogue catalogue=crepo.findById(catalogueId).orElseThrow(()->new RuntimeException("Show not found!"));
		episode.setCatalogue(catalogue);
		erepo.save(episode);
	}

	public List <Episode> showEp(String catalogueId) {
		Catalogue catalogue=crepo.findById(catalogueId).orElseThrow(()->new RuntimeException("Show not found!"));
		return catalogue.getEpisodes();
	}
	
	public void updateEp(String id, Episode episode, HttpSession session) {
		checkAdmin(session);
		Episode ep=erepo.findById(id).orElseThrow(()->new RuntimeException("Episode not found!"));
		ep.setEpno(episode.getEpno());
		ep.setUrl(episode.getUrl());
		erepo.save(ep);
	}

	public void deleteEp(String id,HttpSession session) {
		checkAdmin(session);
		erepo.deleteById(id);
	}

	public Episode searchEp(String catalogueId,int epno) {
		Episode episode=erepo.findByCatalogueIdAndEpno(catalogueId,epno).orElseThrow(()->new RuntimeException("Episode not found!"));
		return episode;
	}
}
