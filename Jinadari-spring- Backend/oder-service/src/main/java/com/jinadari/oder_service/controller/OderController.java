package com.jinadari.oder_service.controller;

import com.jinadari.oder_service.entity.Order;
import com.jinadari.oder_service.entity.OrderItem;
import com.jinadari.oder_service.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.Date;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin("*")
public class OderController {

    @Autowired
    private OrderRepository orderRepository;

    private RestTemplate restTemplate = new RestTemplate();

    private final String PRODUCT_SERVICE_URL = "http://localhost:8081/api/products";

    @PostMapping("/place-order")
    public ResponseEntity<Order> placeOrder(@RequestBody Order order) {
        order.setOrderDate(new Date());
        order.setStatus("PENDING");

        if (order.getOrderItems() != null) {
            for (OrderItem item : order.getOrderItems()) {
                item.setOrder(order);
            }
        }

        Order savedOrder = orderRepository.save(order);

        if (savedOrder.getOrderItems() != null) {
            for (OrderItem item : savedOrder.getOrderItems()) {
                try {
                    String reduceStockUrl = PRODUCT_SERVICE_URL + "/" + item.getProductId() + "/reduce-stock?quantity=" + item.getQuantity();

                    restTemplate.put(reduceStockUrl, null);
                    System.out.println("Successfully reduced stock for Product ID: " + item.getProductId());
                } catch (Exception e) {
                    System.err.println("Failed to reduce stock for Product ID: " + item.getProductId() + " Error: " + e.getMessage());
                }
            }
        }

        return ResponseEntity.ok(savedOrder);
    }

    @GetMapping
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
        Order order = orderRepository.findById(id).orElseThrow();
        order.setStatus(status);
        return ResponseEntity.ok(orderRepository.save(order));
    }

    @GetMapping("/user/{email}")
    public ResponseEntity<List<Order>> getOrdersByUserEmail(@PathVariable String email) {
        List<Order> userOrders = orderRepository.findByCustomerEmail(email);
        return ResponseEntity.ok(userOrders);
    }
}