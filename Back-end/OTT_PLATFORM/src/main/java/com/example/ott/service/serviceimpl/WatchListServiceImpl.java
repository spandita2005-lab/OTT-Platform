package com.example.ott.service.serviceimpl;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.ott.entity.Catalogue;
import com.example.ott.entity.Episode;
import com.example.ott.entity.User;
import com.example.ott.entity.WatchList;
import com.example.ott.repository.EpisodeRepository;
import com.example.ott.repository.UserRepository;
import com.example.ott.repository.WatchListRepository;
import com.example.ott.service.WatchListService;

import jakarta.servlet.http.HttpSession;

@Service
public class WatchListServiceImpl implements WatchListService {
	@Autowired
	WatchListRepository wlrepo;
	
	@Autowired
	UserRepository urepo;
	
	@Autowired
	EpisodeRepository erepo;
	
	public void checkLogin(HttpSession session) {
		Long userId=(Long)session.getAttribute("userid");
		if(userId==null) {
			throw new RuntimeException("Login required!");
		}
	}
	
	public void toWatchHistory(String episodeId,HttpSession session) {
		checkLogin(session);
		Long userId=(Long)session.getAttribute("userid");
		Optional <WatchList> ws=wlrepo.findByUserIdAndEpisodeId(userId, episodeId);
		if(ws.isPresent()) {
			return;
		}
		User user=urepo.findById(userId).orElseThrow(()->new RuntimeException("User not found!"));
		Episode episode=erepo.findById(episodeId).orElseThrow(()->new RuntimeException("Episode not found!"));
		WatchList watchedshow=new WatchList();
		watchedshow.setUser(user);
		watchedshow.setEpisode(episode);
		wlrepo.save(watchedshow);	
	}

	public List <Catalogue> getWatchHistory(HttpSession session) {
		checkLogin(session);
		String userRole=(String)session.getAttribute("userrole");
		if(userRole==null||!userRole.equals("user")) {
			throw new RuntimeException("Login to check!");
		}
		Long userId=(Long)session.getAttribute("userid");
		List <WatchList> watchhistory=wlrepo.findByUserId(userId);
		return watchhistory.stream()
				.map(w->w.getEpisode().getCatalogue())
				.distinct()
				.toList();
	}

}
