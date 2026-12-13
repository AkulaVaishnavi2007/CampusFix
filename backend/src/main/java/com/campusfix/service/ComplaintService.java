package com.campusfix.service;
import java.util.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.campusfix.dto.*;
import com.campusfix.entity.*;
import com.campusfix.enums.*;
import com.campusfix.repository.*;
import com.campusfix.exception.*;
import org.springframework.security.access.AccessDeniedException;
@Service @Transactional
public class ComplaintService {
    private final ComplaintRepository complaints;
    private final ComplaintHistoryRepository history;
    private final CategoryService categories;
    private final UserService users;
    public record HistoryView(ComplaintStatus oldStatus, ComplaintStatus newStatus, String updatedBy, String updatedAt, String remarks) {}
    public ComplaintService(ComplaintRepository complaints, ComplaintHistoryRepository history, CategoryService categories, UserService users) {
        this.complaints = complaints; this.history = history; this.categories = categories; this.users = users;
    }
    public ComplaintResponse create(ComplaintRequest r, String email) {
        var c = new Complaint();
        c.setUser(users.byEmail(email));
        apply(c, r);
        complaints.save(c);
        record(c, null, c.getUser(), "Complaint submitted");
        return ComplaintResponse.from(c);
    }
    public List<ComplaintResponse> list(String email) {
        User u = users.byEmail(email);
        var found = switch (u.getRole()) {
            case ADMIN -> complaints.findAll();
            case STAFF -> complaints.findByAssignedStaffId(u.getId());
            case STUDENT -> complaints.findByUserId(u.getId());
        };
        return found.stream().map(ComplaintResponse::from).toList();
    }
    public ComplaintResponse view(Long id, String email) { return ComplaintResponse.from(visible(id, email)); }
    public List<HistoryView> history(Long id, String email) {
        visible(id, email);
        return history.findByComplaintIdOrderByIdAsc(id).stream().map(h -> new HistoryView(h.getOldStatus(), h.getNewStatus(),
            h.getUpdatedBy().getName(), h.getUpdatedAt().toString(), h.getRemarks())).toList();
    }
    public ComplaintResponse update(Long id, ComplaintRequest r, String email) {
        var c = editable(id, email);
        apply(c, r);
        return ComplaintResponse.from(complaints.saveAndFlush(c));
    }
    public void delete(Long id, String email) {
        var c = editable(id, email);
        history.deleteByComplaintId(id);
        complaints.delete(c);
    }
    public Complaint get(Long id) { return complaints.findById(id).orElseThrow(() -> new ResourceNotFoundException("Complaint not found")); }
    public void changeStatus(Complaint c, ComplaintStatus next, User by, String remarks) {
        var old = c.getStatus();
        c.setStatus(next);
        record(c, old, by, remarks);
    }
    private void record(Complaint c, ComplaintStatus old, User by, String remarks) {
        var h = new ComplaintHistory();
        h.setComplaint(c); h.setOldStatus(old); h.setNewStatus(c.getStatus()); h.setUpdatedBy(by); h.setRemarks(remarks);
        history.save(h);
    }
    private void apply(Complaint c, ComplaintRequest r) {
        c.setTitle(r.title()); c.setDescription(r.description()); c.setLocation(r.location());
        c.setImageUrl(r.imageUrl()); c.setCategory(categories.get(r.categoryId()));
    }
    private Complaint visible(Long id, String email) {
        User u = users.byEmail(email);
        Complaint c = get(id);
        boolean ok = u.getRole() == Role.ADMIN || c.getUser().getId().equals(u.getId())
            || (c.getAssignedStaff() != null && c.getAssignedStaff().getId().equals(u.getId()));
        if (!ok) throw new AccessDeniedException("Not yours");
        return c;
    }
    private Complaint editable(Long id, String email) {
        Complaint c = visible(id, email);
        if (!c.getUser().getEmail().equals(email)) throw new AccessDeniedException("Not yours");
        if (c.getStatus() != ComplaintStatus.PENDING) throw new BadRequestException("Only PENDING complaints can be changed");
        return c;
    }
}
