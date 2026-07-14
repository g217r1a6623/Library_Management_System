package com.LibraryManagement.Controller;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.FilterConfig;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.annotation.WebFilter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import java.io.IOException;

@WebFilter("/*")
public class AuthFilter implements Filter {

    @Override
    public void init(FilterConfig filterConfig) throws ServletException { }

    @Override
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain) throws IOException, ServletException {
        HttpServletRequest request = (HttpServletRequest) req;
        HttpServletResponse response = (HttpServletResponse) res;

        String path = request.getRequestURI().substring(request.getContextPath().length());

        // Allow public resources and login
        if (path.startsWith("/LoginController") || path.startsWith("/index.html") || path.equals("/") || path.startsWith("/assets") || path.endsWith(".css") || path.endsWith(".js") || path.endsWith(".png") || path.endsWith(".ico") || path.startsWith("/webjars")) {
            chain.doFilter(req, res);
            return;
        }

        HttpSession session = request.getSession(false);
        boolean loggedIn = session != null && session.getAttribute("user") != null;

        if (loggedIn) {
            chain.doFilter(req, res);
        } else {
            // If this looks like an API call, return 401, otherwise redirect to login page
            if ("XMLHttpRequest".equals(request.getHeader("X-Requested-With")) || request.getRequestURI().contains("/api") || request.getRequestURI().endsWith(".do")) {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            } else {
                response.sendRedirect(request.getContextPath() + "/index.html#/login");
            }
        }
    }

    @Override
    public void destroy() { }
}
