package com.jinadari.productservice.controller;

import com.jinadari.productservice.model.WishlistItem;
import com.jinadari.productservice.repository.WishlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin("*")
public class WishlistController {

    @Autowired
    private WishlistRepository wishlistRepository;


    @PostMapping("/toggle")
    public ResponseEntity<?> toggleWishlist(@RequestBody WishlistItem item) {
        Optional<WishlistItem> existingItem = wishlistRepository.findByUserEmailAndProductId(item.getUserEmail(), item.getProductId());

        if (existingItem.isPresent()) {

            wishlistRepository.delete(existingItem.get());
            return ResponseEntity.ok().body("{\"message\": \"Removed from wishlist\"}");
        } else {

            WishlistItem savedItem = wishlistRepository.save(item);
            return ResponseEntity.ok(savedItem);
        }
    }

    @GetMapping("/{email}")
    public ResponseEntity<List<WishlistItem>> getWishlistByUser(@PathVariable String email) {
        return ResponseEntity.ok(wishlistRepository.findByUserEmail(email));
    }

    @DeleteMapping("/remove/{id}")
    public ResponseEntity<?> removeFromWishlist(@PathVariable Long id) {
        wishlistRepository.deleteById(id);
        return ResponseEntity.ok().body("{\"message\": \"Item deleted\"}");
    }
}
