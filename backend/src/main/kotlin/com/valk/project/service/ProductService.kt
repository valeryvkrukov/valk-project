package com.valk.project.service

import com.valk.project.dto.ProductV1
import com.valk.project.dto.ProductV2
import com.valk.project.repository.ProductRepository
import org.springframework.stereotype.Service

@Service
class ProductService(private val productRepository: ProductRepository) {

    fun getProductsForV1(): List<ProductV1> {
        return productRepository.findAllProducts().map { (val id, val title) ->
            ProductV1(id = id, name = title)
        }
    }

    fun getProductsForV2(): List<ProductV2> {
        return productRepository.findAllProducts().map { (val id, val title, val price) ->
            ProductV2(id = id, name = title, price = price)
        }
    }
}