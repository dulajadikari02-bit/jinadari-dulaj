package com.jinadari.marketing_service.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "coupons")
@Data

public class Coupon {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String code;

    private String type;
    private double value;
    private String expiryDate;
    private int usageLimit;
    private int usedCount = 0;
}
