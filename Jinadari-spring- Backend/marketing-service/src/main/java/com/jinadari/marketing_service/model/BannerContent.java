package com.jinadari.marketing_service.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "banner_content")
@Data
public class BannerContent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String imageUrl;
    private String subtitle;
    private String title;
    private String btnText;
    private String btnLink;


    private int arrivalsCount;
}
