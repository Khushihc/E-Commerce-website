package com.ecommerce.repository;

import com.ecommerce.model.Order;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class OrderRepository {

    private final JdbcTemplate jdbcTemplate;

    public OrderRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Order> orderRowMapper = (rs, rowNum) -> new Order(
            rs.getInt("id"),
            rs.getString("user_email"),
            rs.getString("full_name"),
            rs.getString("address"),
            rs.getString("payment_method"),
            rs.getBigDecimal("total_amount"),
            rs.getString("order_items"),
            rs.getTimestamp("order_date").toLocalDateTime()
    );

    public List<Order> findAll() {
        String sql = "SELECT * FROM orders ORDER BY order_date DESC";
        return jdbcTemplate.query(sql, orderRowMapper);
    }

    public int save(Order order) {
        String sql = "INSERT INTO orders (user_email, full_name, address, payment_method, total_amount, order_items) VALUES (?, ?, ?, ?, ?, ?)";
        return jdbcTemplate.update(sql, order.getUserEmail(), order.getFullName(), order.getAddress(), order.getPaymentMethod(), order.getTotalAmount(), order.getOrderItems());
    }
}
