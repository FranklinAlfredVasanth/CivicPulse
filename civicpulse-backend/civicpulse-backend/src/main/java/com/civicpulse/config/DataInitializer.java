package com.civicpulse.config;

import com.civicpulse.model.*;
import com.civicpulse.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository       userRepository;
    private final DepartmentRepository departmentRepository;
    private final CategoryRepository   categoryRepository;
    private final PasswordEncoder      passwordEncoder;

    @Override
    public void run(String... args) {
        seedDepartments();
        seedCategories();
        seedAdminUser();
    }

    private void seedDepartments() {
        if (departmentRepository.count() > 0) return;

        departmentRepository.save(Department.builder().name("Water Supply").code("WATER").icon("🚰").slaDays(3).build());
        departmentRepository.save(Department.builder().name("Street Lighting").code("LIGHT").icon("💡").slaDays(2).build());
        departmentRepository.save(Department.builder().name("Roads & Infrastructure").code("ROADS").icon("🛣").slaDays(5).build());
        departmentRepository.save(Department.builder().name("Sanitation").code("SANITATION").icon("🗑").slaDays(2).build());
        departmentRepository.save(Department.builder().name("Drainage").code("DRAINAGE").icon("💧").slaDays(3).build());

        log.info("✅ Departments seeded.");
    }

    private void seedCategories() {
        if (categoryRepository.count() > 0) return;

        Department water     = departmentRepository.findByCode("WATER").orElseThrow();
        Department light     = departmentRepository.findByCode("LIGHT").orElseThrow();
        Department roads     = departmentRepository.findByCode("ROADS").orElseThrow();
        Department sanitation= departmentRepository.findByCode("SANITATION").orElseThrow();
        Department drainage  = departmentRepository.findByCode("DRAINAGE").orElseThrow();

        categoryRepository.save(Category.builder().name("Water Supply").icon("🚰").department(water).slaDays(3).build());
        categoryRepository.save(Category.builder().name("Street Lighting").icon("💡").department(light).slaDays(2).build());
        categoryRepository.save(Category.builder().name("Roads & Potholes").icon("🛣").department(roads).slaDays(5).build());
        categoryRepository.save(Category.builder().name("Sanitation / Garbage").icon("🗑").department(sanitation).slaDays(2).build());
        categoryRepository.save(Category.builder().name("Drainage / Waterlogging").icon("💧").department(drainage).slaDays(3).build());
        categoryRepository.save(Category.builder().name("Parks & Public Spaces").icon("🌳").department(roads).slaDays(7).build());
        categoryRepository.save(Category.builder().name("Pest Control").icon("🐛").department(sanitation).slaDays(4).build());
        categoryRepository.save(Category.builder().name("Electricity").icon("🔌").department(light).slaDays(2).build());

        log.info("✅ Categories seeded.");
    }

    private void seedAdminUser() {
        if (userRepository.existsByEmail("admin@civicpulse.gov")) return;

        userRepository.save(User.builder()
                .firstName("Municipal")
                .lastName("Admin")
                .email("admin@civicpulse.gov")
                .password(passwordEncoder.encode("Admin@1234"))
                .phone("+910000000000")
                .role(Role.ADMIN)
                .active(true)
                .emailVerified(true)
                .build());

        log.info("✅ Admin user seeded — email: admin@civicpulse.gov | password: Admin@1234");
    }
}