package com.prueba.api.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.prueba.api.Models.UsuarioModel;

@Repository 
public interface UsuarioRepository extends JpaRepository<UsuarioModel,Long>{
    public List<UsuarioModel> findAll();
  /*   public Optional<UsuarioModel> findById(Long id); */
}
