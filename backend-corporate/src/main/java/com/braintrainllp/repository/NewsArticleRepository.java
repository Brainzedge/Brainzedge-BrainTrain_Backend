package com.braintrainllp.repository;
import com.braintrainllp.entity.NewsArticle;
import com.braintrainllp.enums.NewsStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.*;
@Repository
public interface NewsArticleRepository extends JpaRepository<NewsArticle, String> {
    List<NewsArticle> findByStatusOrderByPublishedAtDesc(NewsStatus status);
    Optional<NewsArticle> findBySlug(String slug);
    boolean existsBySlug(String slug);
}
