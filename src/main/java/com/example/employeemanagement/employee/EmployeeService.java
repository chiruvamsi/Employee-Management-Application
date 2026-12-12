package com.example.employeemanagement.employee;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class EmployeeService {
    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    public List<EmployeeResponse> findAll() {
        return repository.findAll()
            .stream()
            .map(EmployeeResponse::from)
            .toList();
    }

    public EmployeeResponse findById(Long id) {
        return EmployeeResponse.from(getEmployee(id));
    }

    public EmployeeResponse create(EmployeeRequest request) {
        if (repository.existsByEmailIgnoreCase(request.email())) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT, "An employee with this email already exists"
            );
        }

        Employee employee = new Employee(
            request.name().trim(),
            request.email().trim().toLowerCase(),
            request.department().trim()
        );

        return EmployeeResponse.from(repository.save(employee));
    }

    public EmployeeResponse update(Long id, EmployeeRequest request) {
        Employee employee = getEmployee(id);

        if (repository.existsByEmailIgnoreCaseAndIdNot(request.email(), id)) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT, "Another employee already uses this email"
            );
        }

        employee.update(
            request.name().trim(),
            request.email().trim().toLowerCase(),
            request.department().trim()
        );

        return EmployeeResponse.from(repository.save(employee));
    }

    public void delete(Long id) {
        Employee employee = getEmployee(id);
        repository.delete(employee);
    }

    private Employee getEmployee(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Employee not found"
            ));
    }
}
