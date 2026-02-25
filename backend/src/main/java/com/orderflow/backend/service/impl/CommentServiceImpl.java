package com.orderflow.backend.service.impl;

import com.orderflow.backend.entity.Notification;
import com.orderflow.backend.entity.Request;
import com.orderflow.backend.entity.RequestComment;
import com.orderflow.backend.entity.User;
import com.orderflow.backend.repository.NotificationRepository;
import com.orderflow.backend.repository.RequestCommentRepository;
import com.orderflow.backend.repository.RequestRepository;
import com.orderflow.backend.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class CommentServiceImpl implements CommentService {

    @Autowired
    private RequestCommentRepository commentRepository;

    @Autowired
    private RequestRepository requestRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Override
    public RequestComment addComment(Long requestId, User user, String content) {
        Request request = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        RequestComment comment = new RequestComment();
        comment.setRequest(request);
        comment.setUser(user);
        comment.setContent(content);

        RequestComment savedComment = commentRepository.save(comment);

        // Notify the other party
        User recipient = user.getId().equals(request.getEmployee().getId())
                ? request.getDepartment()
                : request.getEmployee();

        Notification notification = new Notification(
                recipient,
                "New comment on request #" + requestId,
                user.getName() + " added a comment: "
                        + (content.length() > 50 ? content.substring(0, 47) + "..." : content));
        notificationRepository.save(notification);

        return savedComment;
    }

    @Override
    public List<RequestComment> getCommentsByRequest(Long requestId) {
        return commentRepository.findByRequestIdOrderByCreatedAtAsc(requestId);
    }
}
