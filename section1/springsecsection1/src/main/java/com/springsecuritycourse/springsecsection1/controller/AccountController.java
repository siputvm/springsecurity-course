package com.springsecuritycourse.springsecsection1.controller;


import com.springsecuritycourse.springsecsection1.model.Accounts;
import com.springsecuritycourse.springsecsection1.model.Customer;
import com.springsecuritycourse.springsecsection1.repository.AccountsRepository;
import com.springsecuritycourse.springsecsection1.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Optional;

@RestController
@RequiredArgsConstructor
public class AccountController {

    private final CustomerRepository customerRepository;
    private final AccountsRepository accountsRepository;

    @GetMapping("/myAccount")
    public Accounts getAccountDetails(@RequestParam String email) {
        Optional<Customer> optionalCustomer = customerRepository.findByEmail(email);
        return optionalCustomer.map(customer -> accountsRepository
                .findByCustomerId(customer.getId()))
                .orElse(null);
    }

}
