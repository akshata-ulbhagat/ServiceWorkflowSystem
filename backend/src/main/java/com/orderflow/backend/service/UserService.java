package com.orderflow.backend.service;

import com.orderflow.backend.entity.User;
import java.util.List;

public interface UserService {
    List<User> getAllUsers();

    User blockUser(Long userId);

    User unblockUser(Long userId);
}
