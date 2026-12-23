package com.campusfix.controller;

import com.campusfix.entity.UploadedFile;
import com.campusfix.exception.*;
import com.campusfix.repository.UploadedFileRepository;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.regex.Pattern;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController @RequestMapping("/api/files")
public class FileController {
    private static final Map<String, String> EXT = Map.of("image/jpeg", "jpg", "image/png", "png", "image/webp", "webp", "image/gif", "gif");
    private static final Pattern NAME = Pattern.compile("[a-f0-9\\-]{36}\\.(jpg|png|webp|gif)");
    private final UploadedFileRepository files;
    public FileController(UploadedFileRepository files) { this.files = files; }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, String> upload(@RequestParam("file") MultipartFile file) throws IOException {
        String type = file.getContentType();
        String ext = EXT.get(type);
        byte[] bytes = file.getBytes();
        if (ext == null || !matches(bytes, ext)) throw new BadRequestException("Only JPG, PNG, WEBP or GIF images are allowed");
        var f = new UploadedFile();
        f.setName(UUID.randomUUID() + "." + ext);
        f.setContentType(type);
        f.setData(bytes);
        files.save(f);
        return Map.of("url", "/api/files/" + f.getName());
    }

    @GetMapping("/{name}")
    public ResponseEntity<byte[]> get(@PathVariable("name") String name) {
        if (!NAME.matcher(name).matches()) throw new ResourceNotFoundException("File not found");
        var f = files.findById(name).orElseThrow(() -> new ResourceNotFoundException("File not found"));
        return ResponseEntity.ok().contentType(MediaType.parseMediaType(f.getContentType()))
            .header("Cache-Control", "public, max-age=86400").body(f.getData());
    }

    /** Checks the first bytes of the file, so a renamed non-image file is refused. */
    private boolean matches(byte[] b, String ext) {
        if (b.length < 12) return false;
        String head = new String(b, 0, 12, StandardCharsets.ISO_8859_1);
        return switch (ext) {
            case "jpg" -> (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF;
            case "png" -> (b[0] & 0xFF) == 0x89 && head.startsWith("\u0089PNG");
            case "gif" -> head.startsWith("GIF8");
            default -> head.startsWith("RIFF") && head.startsWith("WEBP", 8);
        };
    }
}
