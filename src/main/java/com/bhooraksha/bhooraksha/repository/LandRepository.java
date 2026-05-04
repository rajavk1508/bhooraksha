package com.bhooraksha.bhooraksha.repository;

import com.bhooraksha.bhooraksha.model.Land;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface LandRepository extends JpaRepository<Land, Long> {
    List<Land> findByUserId(Long userId);

    @Query("SELECT l FROM Land l WHERE LOWER(l.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(l.user.fullName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(l.user.username) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Land> searchByTitle(@Param("keyword") String keyword);

    @Query("SELECT l FROM Land l WHERE l.user.id = :userId AND (LOWER(l.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(l.user.fullName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(l.user.username) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<Land> searchByTitleAndUserId(@Param("keyword") String keyword, @Param("userId") Long userId);
}
