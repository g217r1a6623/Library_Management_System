package com.lms.Repository;

import com.lms.Exceptions.MemberDaoException;
import com.lms.Models.UserAccount;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.Types;

@Repository
public class UserAccountRepo {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public UserAccount findByEmail(String email) {
        String sql = "SELECT userId, email, password, name, role FROM user_account WHERE email = ?";

        try {
            return jdbcTemplate.queryForObject(sql, new Object[]{email}, (rs, rowNum) -> mapResultToUserAccount(rs));
        } catch (EmptyResultDataAccessException ex) {
            return null;
        } catch (Exception ex) {
            throw new MemberDaoException("Failed to fetch user by email", ex);
        }
    }

    public int createUser(UserAccount user) {
        String insert = "INSERT INTO user_account(email, password, name, role) VALUES (?, ?, ?, ?)";
        KeyHolder keyHolder = new GeneratedKeyHolder();

        try {
            jdbcTemplate.update(connection -> {
                PreparedStatement ps = connection.prepareStatement(insert, Statement.RETURN_GENERATED_KEYS);
                ps.setString(1, user.getEmail());
                ps.setString(2, user.getPassword());
                ps.setString(3, user.getName());
                ps.setString(4, user.getRole());
                return ps;
            }, keyHolder);

            Number generatedKey = keyHolder.getKey();
            return generatedKey != null ? generatedKey.intValue() : 0;
        } catch (Exception ex) {
            throw new MemberDaoException("Failed to create user account", ex);
        }
    }

    private UserAccount mapResultToUserAccount(ResultSet rs) throws SQLException {
        return new UserAccount(
                rs.getInt("userId"),
                rs.getString("email"),
                rs.getString("password"),
                rs.getString("name"),
                rs.getString("role")
        );
    }
}
