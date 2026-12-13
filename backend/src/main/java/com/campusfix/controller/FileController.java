package com.campusfix.controller;

import com.campusfix.exception.*;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import java.util.regex.Pattern;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController @RequestMapping("/api/files")
public class FileController {
    private static final Map<String, String> EXT = Map.of("image/jpeg", "jpg", "image/png", "png", "image/webp", "webp", "image/gif", "gif");
    private static final Pattern NAME = Pattern.compile("[a-f0-9\\-]{36}\\.(jpg|png|webp|gif)");
    private final Path dir;
    public FileController(@Value("${upload.dir}") String dir) throws IOException {
        this.dir = Path.of(dir).toAbsolutePath();
        Files.createDirectories(this.dir);
    }
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, String> upload(@RequestParam("file") MultipartFile file) throws IOException {
        String ext = EXT.get(file.getContentType());
        if (ext == null || !matches(file.getInputStream().readNBytes(12), ext))
            throw new BadRequestException("Only JPG, PNG, WEBP or GIF images are allowed");
        String name = UUID.randomUUID() + "." + ext;
        file.transferTo(dir.resolve(name));
        return Map.of("url", "/api/files/" + name);
    }
    @GetMapping("/{name}")
    public ResponseEntity<Resource> get(@PathVariable("name") String name) {
        Path p = dir.resolve(name).normalize();
        if (!NAME.matcher(name).matches() || !Files.isRegularFile(p)) throw new ResourceNotFoundException("File not found");
        String ext = name.substring(name.lastIndexOf('.') + 1);
        String type = EXT.entrySet().stream().filter(e -> e.getValue().equals(ext)).findFirst().get().getKey();
        return ResponseEntity.ok().contentType(MediaType.parseMediaType(type))
            .header("Cache-Control", "public, max-age=86400").body(new FileSystemResource(p));
    }
    /** Checks the first bytes of the file, so a renamed non-image file is refused. */
    private boolean matches(byte[] b, String ext) {
        if (b.length < 12) return false;
        String head = new String(b, StandardCharsets.ISO_8859_1);
        return switch (ext) {
            case "jpg" -> (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF;
            case "png" -> (b[0] & 0xFF) == 0x89 && head.startsWith("\u0089PNG", 0);
            case "gif" -> head.startsWith("GIF8");
            default -> head.startsWith("RIFF") && head.startsWith("WEBP", 8);
        };
    }
}
