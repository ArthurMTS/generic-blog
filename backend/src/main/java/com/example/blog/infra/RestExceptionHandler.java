package com.example.blog.infra;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import java.util.Arrays;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@RestControllerAdvice
public class RestExceptionHandler {
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    private ResponseEntity<String> mismatchType(MethodArgumentTypeMismatchException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    private ResponseEntity<String> argumentNotValid(MethodArgumentNotValidException e) {
        StringBuilder message = new StringBuilder();
        Pattern pattern = Pattern.compile("(?<=default message \\[)[^]]*(?=])");
        Matcher matcher = pattern.matcher(e.getMessage());
        while(matcher.find()) {
            var start = matcher.start();
            var end = matcher.end();
            message.append(e.getMessage(), start, end);
            message.append(" ");
        }

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(message.toString());
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    private ResponseEntity<String> httpMessageNotReadable(HttpMessageNotReadableException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
    }
}
