package com.example.blog.controllers;

import com.example.blog.DTOs.PostDTO;
import com.example.blog.Services.PostService;
import com.example.blog.models.PostModel;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@RestController
@RequestMapping("/posts")
public class PostController {
    @Autowired
    PostService service;

    @GetMapping
    public ResponseEntity<List<PostModel>> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(service.getAllPosts());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Object> getOne(@PathVariable(name = "id")UUID id) {
        var post = service.getOnePost(id);
        if (post == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found.");
        }
        return ResponseEntity.status(HttpStatus.OK).body(post);
    }

    @PostMapping
    public ResponseEntity<PostModel> create(@Valid @RequestBody PostDTO data) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createPost(data));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> delete(@PathVariable(name = "id") UUID id) {
        var post = service.deletePost(id);
        if (post == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found.");
        }
        return ResponseEntity.status(HttpStatus.OK).body("Post deleted successfully");
    }

    @PutMapping("/{id}")
    public ResponseEntity<Object> update(
            @PathVariable(name = "id") UUID id,
            @Valid @RequestBody PostDTO data
    ) {
        var post = service.updatePost(id, data);
        if (post == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found.");
        }
        return ResponseEntity.status(HttpStatus.OK).body(post);
    }
}
