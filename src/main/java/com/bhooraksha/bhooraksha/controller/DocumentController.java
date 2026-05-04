package com.bhooraksha.bhooraksha.controller;

import com.bhooraksha.bhooraksha.model.Document;
import com.bhooraksha.bhooraksha.model.User;
import com.bhooraksha.bhooraksha.repository.DocumentRepository;
import com.bhooraksha.bhooraksha.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/upload")
    public ResponseEntity<?> uploadDocument(@RequestParam("file") MultipartFile file, @RequestParam("userId") Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            return ResponseEntity.badRequest().body("User not found");
        }

        try {
            Document doc = new Document();
            doc.setFileName(file.getOriginalFilename());
            doc.setFileType(file.getContentType());
            doc.setData(file.getBytes());
            doc.setUser(user);
            doc.setStatus("PENDING");
            documentRepository.save(doc);
            return ResponseEntity.ok(Map.of("message", "File uploaded successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Could not upload file: " + e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getUserDocuments(@PathVariable Long userId) {
        List<Document> docs = documentRepository.findByUserId(userId);
        List<Map<String, Object>> response = docs.stream().map(this::toDto).collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Map<String, Object>>> getAllDocuments() {
        List<Document> docs = documentRepository.findAll();
        List<Map<String, Object>> response = docs.stream().map(this::toDto).collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/download/{id}")
    public ResponseEntity<byte[]> downloadDocument(@PathVariable Long id) {
        Document doc = documentRepository.findById(id).orElse(null);
        if (doc == null || doc.getData() == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + doc.getFileName() + "\"")
                .contentType(MediaType.parseMediaType(doc.getFileType() != null ? doc.getFileType() : "application/octet-stream"))
                .body(doc.getData());
    }

    @PutMapping("/status/{id}")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status) {
        Document doc = documentRepository.findById(id).orElse(null);
        if (doc != null) {
            doc.setStatus(status);
            documentRepository.save(doc);
            return ResponseEntity.ok(Map.of("message", "Status updated"));
        }
        return ResponseEntity.badRequest().body("Document not found");
    }

    private Map<String, Object> toDto(Document doc) {
        Map<String, Object> dto = new HashMap<>();
        dto.put("id", doc.getId());
        dto.put("fileName", doc.getFileName());
        dto.put("fileType", doc.getFileType());
        dto.put("status", doc.getStatus());
        dto.put("userName", doc.getUser() != null ? doc.getUser().getUsername() : "Unknown");
        return dto;
    }
}
