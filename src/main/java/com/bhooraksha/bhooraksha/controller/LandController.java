package com.bhooraksha.bhooraksha.controller;

import com.bhooraksha.bhooraksha.model.Land;
import com.bhooraksha.bhooraksha.model.Document;
import com.bhooraksha.bhooraksha.model.User;
import com.bhooraksha.bhooraksha.repository.LandRepository;
import com.bhooraksha.bhooraksha.repository.DocumentRepository;
import com.bhooraksha.bhooraksha.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/lands")
public class LandController {

    @Autowired
    private LandRepository landRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DocumentRepository documentRepository;

    @PostMapping("/save")
    public ResponseEntity<?> saveLand(@RequestParam Long userId, @RequestBody Land land) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            return ResponseEntity.badRequest().body("User not found");
        }
        land.setUser(user);
        land.setStatus("PENDING");
        landRepository.save(land);
        return ResponseEntity.ok(land);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Land>> getUserLands(@PathVariable Long userId) {
        return ResponseEntity.ok(landRepository.findByUserId(userId));
    }
    
    @GetMapping("/all")
    public ResponseEntity<List<Land>> getAllLands() {
        return ResponseEntity.ok(landRepository.findAll());
    }

    @PutMapping("/status/{id}")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status) {
        Land land = landRepository.findById(id).orElse(null);
        if (land != null) {
            land.setStatus(status);
            landRepository.save(land);
            return ResponseEntity.ok(land);
        }
        return ResponseEntity.badRequest().body("Land not found");
    }

    @GetMapping("/search")
    public ResponseEntity<List<Map<String, Object>>> searchLands(
            @RequestParam String keyword,
            @RequestParam(required = false) Long userId,
            @RequestParam(defaultValue = "ADMIN") String role) {

        List<Land> lands;
        if ("ADMIN".equals(role)) {
            lands = landRepository.searchByTitle(keyword);
        } else if (userId != null) {
            lands = landRepository.searchByTitleAndUserId(keyword, userId);
        } else {
            lands = landRepository.searchByTitle(keyword);
        }

        List<Map<String, Object>> results = lands.stream().map(land -> {
            Map<String, Object> dto = new LinkedHashMap<>();
            dto.put("id", land.getId());
            dto.put("title", land.getTitle());
            dto.put("area", land.getArea());
            dto.put("status", land.getStatus());
            dto.put("description", land.getDescription());
            dto.put("geojsonCoordinates", land.getGeojsonCoordinates());

            // User info
            if (land.getUser() != null) {
                Map<String, Object> userDto = new LinkedHashMap<>();
                userDto.put("id", land.getUser().getId());
                userDto.put("username", land.getUser().getUsername());
                userDto.put("fullName", land.getUser().getFullName());
                dto.put("user", userDto);

                // Documents belonging to this land's owner
                List<Document> userDocs = documentRepository.findByUserId(land.getUser().getId());
                List<Map<String, Object>> docDtos = userDocs.stream().map(doc -> {
                    Map<String, Object> d = new LinkedHashMap<>();
                    d.put("id", doc.getId());
                    d.put("fileName", doc.getFileName());
                    d.put("fileType", doc.getFileType());
                    d.put("status", doc.getStatus());
                    return d;
                }).collect(Collectors.toList());
                dto.put("documents", docDtos);
            }
            return dto;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(results);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getLandById(@PathVariable Long id) {
        Land land = landRepository.findById(id).orElse(null);
        if (land == null) {
            return ResponseEntity.notFound().build();
        }

        Map<String, Object> dto = new LinkedHashMap<>();
        dto.put("id", land.getId());
        dto.put("title", land.getTitle());
        dto.put("area", land.getArea());
        dto.put("status", land.getStatus());
        dto.put("description", land.getDescription());
        dto.put("geojsonCoordinates", land.getGeojsonCoordinates());

        if (land.getUser() != null) {
            Map<String, Object> userDto = new LinkedHashMap<>();
            userDto.put("id", land.getUser().getId());
            userDto.put("username", land.getUser().getUsername());
            userDto.put("fullName", land.getUser().getFullName());
            dto.put("user", userDto);

            List<Document> userDocs = documentRepository.findByUserId(land.getUser().getId());
            List<Map<String, Object>> docDtos = userDocs.stream().map(doc -> {
                Map<String, Object> d = new LinkedHashMap<>();
                d.put("id", doc.getId());
                d.put("fileName", doc.getFileName());
                d.put("fileType", doc.getFileType());
                d.put("status", doc.getStatus());
                return d;
            }).collect(Collectors.toList());
            dto.put("documents", docDtos);
        }
        return ResponseEntity.ok(dto);
    }
}

