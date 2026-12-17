import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UsuarioModel } from '../../model/usuariomodel';
import { UsuarioService } from '../../services/usuarioservice';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{

  listaUsuarios:UsuarioModel[]=[];

  constructor(public usuarioService:UsuarioService,public chg:ChangeDetectorRef){}

  ngOnInit(): void {
    this.load();
  }

  load(){
    this.usuarioService.getUsuarios().subscribe(data=>{
      this.listaUsuarios=data;
      console.log(this.listaUsuarios);
      this.chg.detectChanges();
    });
    
  }


}
