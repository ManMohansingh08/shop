package com.example.shop;

import org.springframework.data.jpa.repository.JpaRepository;

// Spring writes findAll(), findById() etc. for us
public interface ProductRepository extends JpaRepository<Product, Long> {
}
