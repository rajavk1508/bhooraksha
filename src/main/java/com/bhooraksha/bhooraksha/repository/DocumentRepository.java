package com.bhooraksha.bhooraksha.repository;

import com.bhooraksha.bhooraksha.model.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByUserId(Long userId);
}
