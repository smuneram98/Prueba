package com.prueba.api.Models;

import jakarta.persistence.*;

@Entity 
@Table (name = "usuario")
public class UsuarioModel {

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private Long id;

    @Column (name = "nombre",nullable = false,length = 50)
    private String nombre;

    @Column (name = "correo",nullable = false,length = 30)
    private String correo;

    @Column (name = "departamento",nullable = false,length = 30)
    private String departamento;

    @Column (name = "ciudad",nullable = false,length = 50)
    private String ciudad;

    public UsuarioModel() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }

    public String getDepartamento() {
        return departamento;
    }

    public void setDepartamento(String departamento) {
        this.departamento = departamento;
    }

    public String getCiudad() {
        return ciudad;
    }

    public void setCiudad(String ciudad) {
        this.ciudad = ciudad;
    }
    
    
}
