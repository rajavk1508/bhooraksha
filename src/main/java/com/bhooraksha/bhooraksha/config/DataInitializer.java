package com.bhooraksha.bhooraksha.config;

import com.bhooraksha.bhooraksha.model.Land;
import com.bhooraksha.bhooraksha.model.User;
import com.bhooraksha.bhooraksha.repository.LandRepository;
import com.bhooraksha.bhooraksha.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserRepository userRepository, LandRepository landRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                // Create Admin
                User admin = new User();
                admin.setUsername("admin");
                admin.setPassword("admin123");
                admin.setFullName("Administrator");
                admin.setRole("ADMIN");
                admin.setStatus("APPROVED");
                userRepository.save(admin);

                // Create Demo User
                User demoUser = new User();
                demoUser.setUsername("demo_user");
                demoUser.setPassword("demo123");
                demoUser.setFullName("Demo User");
                demoUser.setRole("USER");
                demoUser.setStatus("APPROVED");
                userRepository.save(demoUser);

                // Add sample lands with real GeoJSON polygon coordinates (Bhadrachalam region)
                Land land1 = new Land();
                land1.setTitle("Forest Plot A - Godavari Region");
                land1.setArea("4.5 Acres");
                land1.setStatus("APPROVED");
                land1.setDescription("Traditional forest dwelling land claimed under FRA 2006. Used for cultivation of paddy and turmeric.");
                land1.setGeojsonCoordinates("{\"type\":\"Feature\",\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[81.005,17.665],[81.012,17.665],[81.012,17.660],[81.005,17.660],[81.005,17.665]]]}}");
                land1.setUser(demoUser);
                landRepository.save(land1);

                Land land2 = new Land();
                land2.setTitle("Agricultural Patch B");
                land2.setArea("2.1 Acres");
                land2.setStatus("PENDING");
                land2.setDescription("Agricultural land near river bank. Seasonal cultivation of maize and millets.");
                land2.setGeojsonCoordinates("{\"type\":\"Feature\",\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[81.018,17.662],[81.023,17.662],[81.023,17.658],[81.018,17.658],[81.018,17.662]]]}}");
                land2.setUser(demoUser);
                landRepository.save(land2);

                Land land3 = new Land();
                land3.setTitle("Community Forest Zone C");
                land3.setArea("8.3 Acres");
                land3.setStatus("APPROVED");
                land3.setDescription("Community forest rights area managed by the local Gram Sabha. Includes minor forest produce collection zone.");
                land3.setGeojsonCoordinates("{\"type\":\"Feature\",\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[80.995,17.670],[81.005,17.670],[81.005,17.664],[80.995,17.664],[80.995,17.670]]]}}");
                land3.setUser(demoUser);
                landRepository.save(land3);
            }
        };
    }
}
