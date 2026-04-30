package com.example.ott.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.ott.entity.WatchList;

public interface WatchListRepository extends JpaRepository<WatchList, Long> {
	Optional <WatchList> findByUserIdAndEpisodeId(Long userId,String episodeId);
	List <WatchList> findByUserId(Long userId);
}
