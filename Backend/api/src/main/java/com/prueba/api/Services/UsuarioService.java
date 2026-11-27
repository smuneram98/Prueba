package com.prueba.api.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.prueba.api.Models.UsuarioModel;
import com.prueba.api.Repository.UsuarioRepository;

@Service 
public class UsuarioService {
    private final UsuarioRepository usuarioRepository;

    UsuarioService(UsuarioRepository usuarioRepository){
        this.usuarioRepository=usuarioRepository;
    }

    public UsuarioModel create(UsuarioModel usuario){
        return usuarioRepository.save(usuario);
    }

    public List<UsuarioModel> listar(){
        return usuarioRepository.findAll();
    }

 /*    public Optional<UsuarioModel> buscarId(Long id){
        return usuarioRepository.findById(id);
    } */

}
