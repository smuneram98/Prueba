import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UsuarioModel } from '../model/usuariomodel';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private URL="http://localhost:8080/api/usuario";
  private city="https://api-colombia.com/api/v1/Department";

  constructor(private http:HttpClient){}

  getUsuarios():Observable<UsuarioModel[]>{
    return this.http.get<UsuarioModel[]>(this.URL);
  }

  crearUsuario(usuario:UsuarioModel):Observable<UsuarioModel>{
    return this.http.post<UsuarioModel>(this.URL,usuario);
  }

  getDepartamentos(){
    return this.http.get<any[]>('https://api-colombia.com/api/v1/Department');
  }

  getCiudades(id:string){
    return this.http.get<any[]>(`${this.city}/${id}/cities`);
  }

  
}
