package com.jinadari.marketing_service.repository;

import com.jinadari.marketing_service.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReviewRepository extends JpaRepository<Review, Long> {}
