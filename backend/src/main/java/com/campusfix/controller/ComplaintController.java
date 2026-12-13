package com.campusfix.controller;
import java.util.*;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.campusfix.dto.*;
import com.campusfix.service.*;
import org.springframework.security.core.Authentication;
import org.springframework.http.HttpStatus;
@RestController @RequestMapping("/api/complaints")
public class ComplaintController {
    private final ComplaintService service;
    public ComplaintController(ComplaintService service) { this.service = service; }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public ComplaintResponse create(@Valid @RequestBody ComplaintRequest r, Authentication a) { return service.create(r, a.getName()); }
    @GetMapping public List<ComplaintResponse> list(Authentication a) { return service.list(a.getName()); }
    @GetMapping("/{id}") public ComplaintResponse get(@PathVariable("id") Long id, Authentication a) { return service.view(id, a.getName()); }
    @GetMapping("/{id}/history")
    public List<ComplaintService.HistoryView> history(@PathVariable("id") Long id, Authentication a) { return service.history(id, a.getName()); }
    @PutMapping("/{id}")
    public ComplaintResponse update(@PathVariable("id") Long id, @Valid @RequestBody ComplaintRequest r, Authentication a) { return service.update(id, r, a.getName()); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") Long id, Authentication a) { service.delete(id, a.getName()); }
}
