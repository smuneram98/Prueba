import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UsuarioService } from '../../services/usuarioservice';
import { CommonModule } from '@angular/common';
import { Department } from '../../model/depto.interface';
import { FormsModule } from '@angular/forms';
import { UsuarioModel } from '../../model/usuariomodel';

@Component({
  selector: 'app-usuario',
  imports: [CommonModule,FormsModule],
  templateUrl: './usuariocomponent.html',
  styleUrl: './usuariocomponent.css',
})
export class UsuarioComponent implements OnInit{

 // deptos:Department[]=[];
  departamentos:any[]=[];
 // deptosnames:any[]=[];
  ciudades:any[]=[];
  id:number|null=null;
  nombre:string='';
  correo:string='';
  depto:string='';
  ciudad:string='';
  deptoname:string='';
  
  constructor(public chg:ChangeDetectorRef,public usuarioService:UsuarioService){}

  ngOnInit(): void {
    this.load();
  }

  load(){
    this.getDeparatamentos();
  
  }

  getDeparatamentos(){
    this.usuarioService.getDepartamentos().subscribe(data=>{
      this.departamentos=data;
      this.chg.detectChanges();
    });

  }

  getCiudades(){
    this.usuarioService.getCiudades(this.depto).subscribe(data=>{
      this.ciudades=data;
      this.chg.detectChanges();
    });
  }

  crearUsuario(){
    for(let i=0;i<this.departamentos.length;i++){
      if(this.departamentos[i].id==parseInt(this.depto)){
        this.deptoname=this.departamentos[i].name
      } 
    }

    let user=new UsuarioModel(this.id,this.nombre,this.correo,this.deptoname,this.ciudad);
    
    console.log(user);
    this.usuarioService.crearUsuario(user).subscribe( 
      res=>console.log(res)
    );
  }



 /*  getdeptos(){
    this.usuarioService.getDepartamentos().subscribe(data=>{
      this.deptos=data;

      console.log('departamentos',this.deptos);
    })
  } */

  /* getCiudades(){
    this.usuarioService.getDepartamentos().subscribe(data=>{
      this.departamentos=data;

      for(let i=0;i<this.departamentos.length;i++){
        this.ciudades[i]=this.departamentos[i].cityCapital.name;
       
      }
      console.log(this.ciudades)
      this.chg.detectChanges();

    });
    
  } */
}
