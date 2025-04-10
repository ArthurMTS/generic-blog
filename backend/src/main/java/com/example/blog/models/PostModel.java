package com.example.blog.models;

import com.example.blog.DTOs.PostDTO;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "tb_posts")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class PostModel {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    private String title;
    private String body;
    private Date date;
    private String author;
    private List<String> tags;
    //private String[] comments;

    public PostModel(PostDTO data) {
        this.title = data.title();
        this.body = data.body();
        this.author = data.author();
        this.tags = data.tags();
        this.date = data.date();
    }
}
