package com.example.shop;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

// Named CustomerOrder because "Order" is a reserved word in SQL
@Entity
@Table(name = "orders")
public class CustomerOrder {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String customerName;
    private String address;
    private BigDecimal total = BigDecimal.ZERO;
    private LocalDateTime createdAt = LocalDateTime.now();

    // Saving an order also saves its items
    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "order_id", nullable = false)
    private List<OrderItem> items = new ArrayList<>();

    protected CustomerOrder() { }

    public CustomerOrder(String customerName, String address) {
        this.customerName = customerName;
        this.address = address;
    }

    public void addItem(Product product, int quantity) {
        items.add(new OrderItem(product.getId(), quantity, product.getPrice()));
        total = total.add(product.getPrice().multiply(BigDecimal.valueOf(quantity)));
    }

    public Long getId() { return id; }
    public BigDecimal getTotal() { return total; }
}
