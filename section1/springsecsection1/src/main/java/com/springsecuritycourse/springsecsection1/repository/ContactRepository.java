package com.springsecuritycourse.springsecsection1.repository;

import com.springsecuritycourse.springsecsection1.model.Contact;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ContactRepository extends CrudRepository<Contact, String> {


}
