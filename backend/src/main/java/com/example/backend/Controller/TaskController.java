package com.example.backend.Controller;

import com.example.backend.Repo.RepoData;
import com.example.backend.models.Task;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:5173") // Frontend port for Vite
public class TaskController {

    @Autowired
    private RepoData taskRepo;

    @GetMapping
    public List<Task> getAll() {
        return taskRepo.findAll();
    }

    @PostMapping
    public Task create(@RequestBody Task task) {
        return taskRepo.save(task);
    }

    @PutMapping("/{id}")
    public Task update(@PathVariable Long id, @RequestBody Task updatedTask) {
        return taskRepo.findById(id).map(task -> {
            task.setTitle(updatedTask.getTitle());
            task.setCategory(updatedTask.getCategory());
            task.setDeadline(updatedTask.getDeadline());
            task.setCompleted(updatedTask.isCompleted());
            return taskRepo.save(task);
        }).orElseThrow(() -> new RuntimeException("Task not found with id " + id));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        taskRepo.deleteById(id);
    }
}

