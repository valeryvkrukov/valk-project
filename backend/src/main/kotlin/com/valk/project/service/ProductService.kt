package com.valk.project.service

import com.valk.project.dto.ProductV1
import com.valk.project.dto.ProductV2
import com.valk.project.repository.ProductRepository
import com.valk.project.repository.ProductEntity

class ProductService(private val productRepository: ProductRepository) {

    fun getProductsForV1(): List<ProductV1> {
        return productRepository.findAllProducts().map { entity ->
            ProductV1(id = entity.id, name = entity.title)
        }
    }

    fun getProductsForV2(): List<ProductV2> {
        return productRepository.findAllProducts().map { entity ->
            ProductV2(id = entity.id, name = entity.title, price = entity.price)
        }
    }
}