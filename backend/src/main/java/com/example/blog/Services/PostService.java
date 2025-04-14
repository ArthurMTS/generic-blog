package com.example.blog.Services;

import com.example.blog.DTOs.PostDTO;
import com.example.blog.models.PostModel;
import com.example.blog.repositories.PostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class PostService {
    @Autowired
    PostRepository repository;

    public Page<PostModel> getAllPosts(Pageable page) {
        return repository.findAll(page);
    }

    public PostModel getOnePost(UUID id) {
        var postO = repository.findById(id);
        return postO.orElse(null);
    }

    public PostModel createPost(PostDTO data) {
        var post = new PostModel(data);
        return repository.save(post);
    }

    public PostModel deletePost(UUID id) {
        var post = getOnePost(id);
        repository.delete(post);
        return post;
    }

    public PostModel updatePost(UUID id, PostDTO data) {
        var post = getOnePost(id);
        if (post == null) {
            return null;
        }
        post.setAuthor(data.author());
        post.setBody(data.body());
        post.setDate(data.date());
        post.setTitle(data.title());
        post.setTags(data.tags());
        return repository.save(post);
    }
}
