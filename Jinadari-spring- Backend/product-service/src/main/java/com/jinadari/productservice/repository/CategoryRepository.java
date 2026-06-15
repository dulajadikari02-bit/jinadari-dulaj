package com.jinadari.productservice.repository;

import com.jinadari.productservice.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
public interface CategoryRepository extends JpaRepository<Category, Long> {}