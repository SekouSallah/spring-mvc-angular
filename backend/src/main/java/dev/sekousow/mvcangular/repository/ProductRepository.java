package dev.sekousow.mvcangular.repository;

import dev.sekousow.mvcangular.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {

}
