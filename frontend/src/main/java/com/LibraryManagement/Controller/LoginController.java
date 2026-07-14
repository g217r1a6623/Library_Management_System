package com.LibraryManagement.Controller;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

@WebServlet("/LoginController")
public class LoginController extends HttpServlet {
    private static final long serialVersionUID = 1L;

    private Properties props = new Properties();

    @Override
    public void init() throws ServletException {
        try (InputStream in = getClass().getClassLoader().getResourceAsStream("com/LibraryManagement/Utils/config.properties")) {
            if (in != null) props.load(in);
        } catch (IOException e) {
            throw new ServletException(e);
        }
    }

    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String email = request.getParameter("email");
        String password = request.getParameter("password");

        String adminEmail = props.getProperty("admin.email", "admin@library");
        String adminPassword = props.getProperty("admin.password", "admin123");

        if (email != null && password != null && email.equals(adminEmail) && password.equals(adminPassword)) {
            HttpSession session = request.getSession(true);
            session.setAttribute("user", email);
            response.setContentType("application/json");
            response.getWriter().write("{\"success\":true}\");
        } else {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"success\":false,\"message\":\"Invalid credentials\"}\");
        }
    }
}
