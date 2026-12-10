package com.valk.project.repository

import org.springframework.stereotype.Repository

data class ProductEntity(val id: Long, val title: String, val price: Double)

@Repository
interface ProductRepository {
    private val products = listOf(
        ProductEntity(1L, "Smartphone", 800.0),
        ProductEntity(2L, "Laptop PRO", 1500.0),
        ProductEntity(3L, "Wireless Headphones", 200.0)
    )

    fun findAllProducts(): List<ProductEntity> = products
}
