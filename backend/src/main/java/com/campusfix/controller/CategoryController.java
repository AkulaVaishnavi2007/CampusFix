package com.campusfix.controller;
import java.util.*;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.campusfix.entity.*;
import com.campusfix.service.*;
import org.springframework.http.HttpStatus;
import jakarta.validation.constraints.*;
@RestController @RequestMapping("/api/categories")
public class CategoryController {
    public record CategoryBody(@NotBlank String categoryName, String description) {}
    private final CategoryService service;
    public CategoryController(CategoryService service) { this.service = service; }
    @GetMapping public List<Category> all() { return service.all(); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Category add(@Valid @RequestBody CategoryBody b) { return service.save(null, b.categoryName(), b.description()); }
    @PutMapping("/{id}")
    public Category update(@PathVariable("id") Long id, @Valid @RequestBody CategoryBody b) { return service.save(id, b.categoryName(), b.description()); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") Long id) { service.delete(id); }
}
