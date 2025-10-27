package com.ccsw.tutorial.client;

import com.ccsw.tutorial.client.model.Client;
import com.ccsw.tutorial.client.model.ClientDTO;

import java.util.List;

public interface ClientService {
    Client get(Long id);

    List<Client> findAll();

    void save(Long id, ClientDTO dto);

    void delete(Long id) throws Exception;
}