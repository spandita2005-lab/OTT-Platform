package com.example.ott.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.ott.entity.Catalogue;

public interface CatalogueRepository extends JpaRepository<Catalogue, String> {
	List <Catalogue> findByName(String name);
}
