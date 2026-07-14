package com.lms.Models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserAccount {
    private Integer userId;
    private String email;
    private String password;
    private String name;
    private String role;
}
