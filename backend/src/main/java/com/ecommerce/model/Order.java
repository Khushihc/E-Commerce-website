package com.ecommerce.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {
    private Integer id;
    private String userEmail;
    private String fullName;
    private String address;
    private String paymentMethod;
    private BigDecimal totalAmount;
    private String orderItems; // JSON string of items for simplicity
    private LocalDateTime orderDate;
}
