package com.example.backend.Repo;

import com.example.backend.models.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.stereotype.Repository;

@Repository
public interface RepoData extends JpaRepository<Task, Long> {
}
