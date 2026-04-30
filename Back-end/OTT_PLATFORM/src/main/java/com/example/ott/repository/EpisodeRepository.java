package com.example.ott.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.ott.entity.Episode;

public interface EpisodeRepository extends JpaRepository<Episode, String> {
	Optional <Episode> findByCatalogueIdAndEpno(String catalogueId,int epno);
}
