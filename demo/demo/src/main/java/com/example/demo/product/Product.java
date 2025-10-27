package com.example.demo.product;
import jakarta.persistence.*;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="products")
public class Product {
       @Id
       @GeneratedValue(strategy = GenerationType.IDENTITY)
       private Long id;
       
       private String name;
       
       private double price;
       
       private String sku;

	   public Long getId() {
		   return id;
	   }

	   public void setId(Long id) {
		   this.id = id;
	   }

	   public String getName() {
		   return name;
	   }

	   public void setName(String name) {
		   this.name = name;
	   }

	   public double getPrice() {
		   return price;
	   }

	   public void setPrice(double price) {
		   this.price = price;
	   }

	   public String getSku() {
		   return sku;
	   }

	   public void setSku(String sku) {
		   this.sku = sku;
	   }

	   public Product(Long id, String name, double price, String sku) {
		super();
		this.id = id;
		this.name = name;
		this.price = price;
		this.sku = sku;
	   }

	   public Product() {
		super();
		// TODO Auto-generated constructor stub
	   }

	   @Override
	   public String toString() {
		return "Product [id=" + id + ", name=" + name + ", price=" + price + ", sku=" + sku + "]";
	   }
       
       
}
