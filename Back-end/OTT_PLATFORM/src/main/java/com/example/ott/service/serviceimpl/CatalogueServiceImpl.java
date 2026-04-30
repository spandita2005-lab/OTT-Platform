package com.example.ott.service.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.ott.entity.Catalogue;
import com.example.ott.entity.Episode;
import com.example.ott.repository.CatalogueRepository;
import com.example.ott.service.CatalogueService;

import jakarta.servlet.http.HttpSession;

@Service
public class CatalogueServiceImpl implements CatalogueService {
	@Autowired
	CatalogueRepository crepo;
	
	private void checkAdmin(HttpSession session) {
		String role=(String)session.getAttribute("userrole");
		if(role==null||!role.equals("admin")){
			throw new RuntimeException("Access denied!");
		}
	}

	public void uploadShow(Catalogue show, HttpSession session) {
		checkAdmin(session);
		if(show.getEpisodes()!=null && !show.getEpisodes().isEmpty()) {
			List <Episode>episode=show.getEpisodes();
			for(Episode ep : episode) {
				ep.setCatalogue(show);
			}
		}
		crepo.save(show);
	}

	public void updateShow(String id, Catalogue show, HttpSession session) {
		checkAdmin(session);
		Catalogue catl=crepo.findById(id).orElseThrow(()->new RuntimeException("Show not found!"));
		catl.setGenre(show.getGenre());
		catl.setDescription(show.getDescription());
		catl.setStatus(show.getStatus());
		catl.setThumbnail(show.getThumbnail());
		catl.setLanguage(show.getLanguage());
		catl.setCountry(show.getCountry());
		crepo.save(catl);
	}

	public void removeShow(String id, HttpSession session) {
		checkAdmin(session);
		crepo.deleteById(id);	
	}

	public List <Catalogue> viewShow() {
		return crepo.findAll();
	}
	
	public List <Catalogue> searchShow(String name) {
		return crepo.findByName(name);
	}
	
	public Catalogue getShowDetails(String id) {
		return crepo.findById(id).orElseThrow(()->new RuntimeException("Show details unavailable!"));
	}
}
