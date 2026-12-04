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
  deptosnames:any[]=[];
  ciudades:any[]=[];
  id:number|null=null;
  nombre:string='';
  correo:string='';
  depto:string='';
  ciudad:string='';
  
  //x?:string=document.getElementById("Departamentos").value;
  y=document.querySelector(".deptos");
  

  constructor(public chg:ChangeDetectorRef,public usuarioService:UsuarioService){}

  ngOnInit(): void {
    this.load();
  }
  

  lis(){
    this.y?.addEventListener
  }

  load(){
    this.getDeparatamentos();
    
    //this.getdeptos();

    //console.log(this.departamentos);

  }

  getDeparatamentos(){
    this.usuarioService.getDepartamentos().subscribe(data=>{
      this.departamentos=data;

      for(let i=0;i<this.departamentos.length;i++){
        this.deptosnames[i]=this.departamentos[i].name;
       
      }
      //console.log(this.deptosnames)
      this.chg.detectChanges();
      
    });
    //this.getCiudades();
  }
  //url='https://api-colombia.com/api/v1/Department/23/cities'
  getCiudades(){

    //this.depto=

    this.usuarioService.getCiudades(this.depto).subscribe(data=>{
      this.ciudades=data;

      //console.log(this.ciudades);
      this.chg.detectChanges();
    })
  }

  crearUsuario(){
    let user=new UsuarioModel(this.id,this.nombre,this.correo,this.depto,this.ciudad);
    
    console.log(user);
    /* this.usuarioService.crearUsuario(user).subscribe( 
      res=>console.log(res)
    ); */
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
