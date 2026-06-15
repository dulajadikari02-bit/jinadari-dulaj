package com.jinadari.productservice.repository;

import com.jinadari.productservice.model.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
public interface WishlistRepository extends JpaRepository<WishlistItem, Long> {
    List<WishlistItem> findByUserEmail(String userEmail);
    Optional<WishlistItem> findByUserEmailAndProductId(String userEmail, Long productId);
}
