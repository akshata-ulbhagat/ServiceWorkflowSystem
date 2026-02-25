package com.orderflow.backend.service;

import com.orderflow.backend.entity.RequestComment;
import com.orderflow.backend.entity.User;
import java.util.List;

public interface CommentService {
    RequestComment addComment(Long requestId, User user, String content);

    List<RequestComment> getCommentsByRequest(Long requestId);
}
