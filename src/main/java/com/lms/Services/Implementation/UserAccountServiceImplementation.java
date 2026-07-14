package com.lms.Services.Implementation;

import com.lms.Exceptions.MemberDaoException;
import com.lms.Models.UserAccount;
import com.lms.Repository.UserAccountRepo;
import com.lms.Services.Interfaces.UserAccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserAccountServiceImplementation implements UserAccountService {

    private static final BCryptPasswordEncoder PASSWORD_ENCODER = new BCryptPasswordEncoder();
    private final UserAccountRepo userAccountRepo;

    @Autowired
    public UserAccountServiceImplementation(UserAccountRepo userAccountRepo) {
        this.userAccountRepo = userAccountRepo;
    }

    @Override
    public UserAccount authenticate(String email, String password) {
        if (email == null || email.isBlank() || password == null || password.isBlank()) {
            throw new MemberDaoException("Email and password are required for login");
        }

        UserAccount user = userAccountRepo.findByEmail(email);
        if (user == null || !PASSWORD_ENCODER.matches(password, user.getPassword())) {
            return null;
        }

        return user;
    }

    @Override
    public int registerUser(UserAccount user) {
        if (user == null || user.getEmail() == null || user.getEmail().isBlank() ||
                user.getPassword() == null || user.getPassword().isBlank()) {
            throw new MemberDaoException("User email and password are required");
        }

        if (user.getRole() == null || user.getRole().isBlank()) {
            user.setRole("USER");
        }

        user.setPassword(PASSWORD_ENCODER.encode(user.getPassword()));
        return userAccountRepo.createUser(user);
    }

    @Override
    public UserAccount findByEmail(String email) {
        return userAccountRepo.findByEmail(email);
    }
}
