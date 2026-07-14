package com.lms.Services.Interfaces;

import com.lms.Models.UserAccount;

public interface UserAccountService {
    UserAccount authenticate(String email, String password);
    int registerUser(UserAccount user);
    UserAccount findByEmail(String email);
}
