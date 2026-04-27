package com.klu.studentanalytics.controller;

import com.klu.studentanalytics.model.User;
import com.klu.studentanalytics.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");
        String role = credentials.get("role"); 

        Optional<User> user = userRepository.findByEmailAndPassword(email, password);
        if (user.isPresent() && user.get().getRole().equalsIgnoreCase(role)) {
            return ResponseEntity.ok(user.get());
        }

        // Mock auto-register to allow seamless testing without manual DB script insertion
        if (email != null && !email.isEmpty() && password != null) {
            User newUser = new User();
            newUser.setEmail(email);
            newUser.setPassword(password);
            newUser.setRole(role != null ? role.toUpperCase() : "STUDENT");
            newUser.setName(email.split("@")[0]);
            userRepository.save(newUser);
            return ResponseEntity.ok(newUser);
        }

        return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
    }
}
