package com.jinadari.marketing_service.controllers;

import com.jinadari.marketing_service.model.BannerContent;
import com.jinadari.marketing_service.model.Coupon;
import com.jinadari.marketing_service.model.Review;
import com.jinadari.marketing_service.repository.BannerContentRepository;
import com.jinadari.marketing_service.repository.CouponRepository;
import com.jinadari.marketing_service.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/marketing")
@CrossOrigin("*")
public class MarketingController {

    @Autowired private CouponRepository couponRepository;
    @Autowired private ReviewRepository reviewRepository;
    @Autowired private BannerContentRepository bannerContentRepository;

    // ==========================================
    // 🎟️ COUPON ENDPOINTS
    // ==========================================
    @GetMapping("/coupons")
    public List<Coupon> getAllCoupons() {
        return couponRepository.findAll();
    }

    @PostMapping("/coupons")
    public Coupon createCoupon(@RequestBody Coupon coupon) {
        return couponRepository.save(coupon);
    }

    @DeleteMapping("/coupons/{id}")
    public void deleteCoupon(@PathVariable Long id) {
        couponRepository.deleteById(id);
    }

    @GetMapping("/coupons/code/{code}")
    public ResponseEntity<?> getCouponByCode(@PathVariable String code) {
        Optional<Coupon> couponOpt = couponRepository.findByCode(code);
        if (couponOpt.isPresent()) {
            return ResponseEntity.ok(couponOpt.get());
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/coupons/{code}/use")
    public ResponseEntity<?> useCoupon(@PathVariable String code) {
        Optional<Coupon> couponOpt = couponRepository.findByCode(code);
        if (couponOpt.isPresent()) {
            Coupon coupon = couponOpt.get();
            if (coupon.getUsedCount() < coupon.getUsageLimit()) {
                coupon.setUsedCount(coupon.getUsedCount() + 1);
                couponRepository.save(coupon);
                return ResponseEntity.ok("Coupon usage updated successfully.");
            } else {
                return ResponseEntity.badRequest().body("Coupon limit reached.");
            }
        }
        return ResponseEntity.notFound().build();
    }

    // ==========================================
    // ⭐ REVIEW ENDPOINTS
    // ==========================================
    @GetMapping("/reviews")
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    // 🚀 අලුතින් Review එකක් දානකොට Save වෙන තැන
    @PostMapping("/reviews")
    public Review createReview(@RequestBody Review review) {
        review.setStatus("Pending"); // අලුත් ඒවා ඔක්කොම මුලින් 'Pending'
        return reviewRepository.save(review);
    }

    @PutMapping("/reviews/{id}/approve")
    public Review approveReview(@PathVariable Long id) {
        Review review = reviewRepository.findById(id).orElseThrow();
        review.setStatus("Approved");
        return reviewRepository.save(review);
    }

    // ==========================================
    // 📢 CONTENT BANNER ENDPOINTS
    // ==========================================
    @GetMapping("/content")
    public List<BannerContent> getBannerContent() {
        List<BannerContent> banners = bannerContentRepository.findAll();
        if (banners.isEmpty()) {
            BannerContent defaultSlide = new BannerContent();
            defaultSlide.setTitle("ELEGANCE DEFINED");
            defaultSlide.setSubtitle("PREMIUM QUALITY");
            defaultSlide.setImageUrl("https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070");
            defaultSlide.setBtnText("SHOP NOW");
            defaultSlide.setBtnLink("/category/dresses");
            defaultSlide.setArrivalsCount(4);
            banners.add(defaultSlide);
        }
        return banners;
    }

    @PostMapping("/content/bulk")
    public List<BannerContent> updateAllBanners(@RequestBody List<BannerContent> newBanners) {
        bannerContentRepository.deleteAll();
        return bannerContentRepository.saveAll(newBanners);
    }
}