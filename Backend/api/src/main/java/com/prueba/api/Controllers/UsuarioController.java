package com.prueba.api.Controllers;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.prueba.api.Models.UsuarioModel;
import com.prueba.api.Services.UsuarioService;

@RestController 
@RequestMapping ("/api/usuario")
@CrossOrigin (origins = "*")
public class UsuarioController {
    
    private final UsuarioService usuarioService;

    UsuarioController(UsuarioService usuarioService){
        this.usuarioService=usuarioService;
    }

    @PostMapping 
    public UsuarioModel crear(@RequestBody UsuarioModel usuarioModel){
        return usuarioService.create(usuarioModel);
    }

    @GetMapping 
    public List<UsuarioModel> listar(){
        return usuarioService.listar();
    }

}
