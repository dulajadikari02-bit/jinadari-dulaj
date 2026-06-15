package com.jinadari.productservice.service;

import com.jinadari.productservice.model.Product;
import com.jinadari.productservice.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    // Product CRUD
    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id).orElse(null);
    }

    // Frontend එකෙන් Category එකක් එබුවාම ඒවට අදාළ Products ටික අදින්නේ මෙන්න මෙතනින්
    public List<Product> getProductsByCategory(Long catId) {
        return productRepository.findByCategoryId(catId);
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
}