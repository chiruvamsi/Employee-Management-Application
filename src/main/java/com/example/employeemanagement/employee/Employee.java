package com.example.employeemanagement.employee;

import jakarta.persistence.*;

@Entity
@Table(
    name = "employees",
    uniqueConstraints = @UniqueConstraint(
        name = "uk_employees_email", columnNames = "email"
    )
)
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 150)
    private String email;

    @Column(nullable = false, length = 100)
    private String department;

    protected Employee() {
        // Required by JPA
    }

    public Employee(String name, String email, String department) {
        this.name = name;
        this.email = email;
        this.department = department;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getDepartment() { return department; }

    public void update(String name, String email, String department) {
        this.name = name;
        this.email = email;
        this.department = department;
    }
}
