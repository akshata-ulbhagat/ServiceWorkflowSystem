package com.orderflow.backend.controller;

import com.orderflow.backend.entity.RequestComment;
import com.orderflow.backend.entity.User;
import com.orderflow.backend.repository.UserRepository;
import com.orderflow.backend.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import com.orderflow.backend.dto.MessageResponse;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/comments")
public class CommentController {

    @Autowired
    private CommentService commentService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/{requestId}")
    public ResponseEntity<?> addComment(@PathVariable Long requestId, @RequestBody Map<String, String> body) {
        String content = body.get("content");
        if (content == null || content.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Comment content cannot be empty"));
        }

        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User user = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();

        try {
            RequestComment comment = commentService.addComment(requestId, user, content);
            return ResponseEntity.ok(comment);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @GetMapping("/{requestId}")
    public List<RequestComment> getComments(@PathVariable Long requestId) {
        return commentService.getCommentsByRequest(requestId);
    }
}
