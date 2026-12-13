package com.campusfix.service;
import java.util.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.campusfix.dto.*;
import com.campusfix.entity.*;
import com.campusfix.enums.*;
import com.campusfix.repository.*;
import com.campusfix.exception.*;
@Service @Transactional
public class AdminService {
    private final ComplaintService service;
    private final ComplaintRepository complaints;
    private final UserRepository users;
    private final UserService userService;
    public AdminService(ComplaintService service, ComplaintRepository complaints, UserRepository users, UserService userService) {
        this.service = service; this.complaints = complaints; this.users = users; this.userService = userService;
    }
    public List<ComplaintResponse> complaints(Long categoryId) {
        var found = categoryId == null ? complaints.findAll() : complaints.findByCategoryId(categoryId);
        return found.stream().map(ComplaintResponse::from).toList();
    }
    public ComplaintResponse assign(Long id, Long staffId, String admin) {
        Complaint c = open(id);
        User staff = users.findById(staffId).orElseThrow(() -> new ResourceNotFoundException("Staff not found"));
        if (staff.getRole() != Role.STAFF) throw new BadRequestException("User is not staff");
        c.setAssignedStaff(staff);
        service.changeStatus(c, ComplaintStatus.ASSIGNED, userService.byEmail(admin), "Assigned to " + staff.getName());
        return ComplaintResponse.from(complaints.saveAndFlush(c));
    }
    public ComplaintResponse status(Long id, StatusUpdateRequest r, String admin) {
        Complaint c = open(id);
        if (c.getStatus() == r.status()) throw new BadRequestException("Status is unchanged");
        if (c.getAssignedStaff() == null && r.status() != ComplaintStatus.REJECTED)
            throw new BadRequestException("Assign staff first");
        if (r.status() == ComplaintStatus.PENDING) throw new BadRequestException("Cannot return to PENDING");
        service.changeStatus(c, r.status(), userService.byEmail(admin), r.remarks());
        return ComplaintResponse.from(complaints.saveAndFlush(c));
    }
    public Map<String, Long> stats() {
        var m = new LinkedHashMap<String, Long>();
        m.put("TOTAL", complaints.count());
        for (var s : ComplaintStatus.values()) m.put(s.name(), complaints.countByStatus(s));
        return m;
    }
    private Complaint open(Long id) {
        Complaint c = service.get(id);
        if (c.getStatus() == ComplaintStatus.RESOLVED || c.getStatus() == ComplaintStatus.REJECTED)
            throw new BadRequestException("Complaint is closed");
        return c;
    }
}
