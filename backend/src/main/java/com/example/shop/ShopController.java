package com.example.shop;

import java.math.BigDecimal;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
public class ShopController {

    private final ProductRepository products;
    private final OrderRepository orders;

    public ShopController(ProductRepository products, OrderRepository orders) {
        this.products = products;
        this.orders = orders;
    }

    // What the frontend sends and receives
    public record Item(Long productId, int quantity) { }
    public record OrderRequest(String customerName, String address, List<Item> items) { }
    public record OrderResponse(Long orderId, BigDecimal total) { }

    @GetMapping("/products")
    public List<Product> getProducts() {
        return products.findAll();
    }

    @PostMapping("/orders")
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse placeOrder(@RequestBody OrderRequest request) {
        if (isBlank(request.customerName()) || isBlank(request.address())
                || request.items() == null || request.items().isEmpty()) {
            throw badRequest("Name, address and at least one item are required");
        }

        CustomerOrder order = new CustomerOrder(request.customerName().trim(), request.address().trim());
        for (Item item : request.items()) {
            if (item == null || item.productId() == null || item.quantity() < 1 || item.quantity() > 100) {
                throw badRequest("Invalid item");
            }
            // Price always comes from the database, never from the browser
            Product product = products.findById(item.productId())
                    .orElseThrow(() -> badRequest("Product not found"));
            order.addItem(product, item.quantity());
        }

        orders.save(order);
        return new OrderResponse(order.getId(), order.getTotal());
    }

    private static boolean isBlank(String s) {
        return s == null || s.isBlank();
    }

    private static ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}
