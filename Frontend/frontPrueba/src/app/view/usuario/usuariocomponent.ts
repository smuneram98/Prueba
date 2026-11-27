import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UsuarioService } from '../../services/usuarioservice';
import { CommonModule } from '@angular/common';
import { Department } from '../../model/depto.interface';

@Component({
  selector: 'app-usuario',
  imports: [CommonModule],
  templateUrl: './usuariocomponent.html',
  styleUrl: './usuariocomponent.css',
})
export class UsuarioComponent implements OnInit{

  deptos:Department[]=[];
  departamentos:any[]=[];
  deptosnames:any[]=[];
  ciudades:any[]=[];
  depto:string='';
  ciudad:string='';

  constructor(public chg:ChangeDetectorRef,public usuarioService:UsuarioService){}

  ngOnInit(): void {
    this.load();
  }
  
  load(){
    this.getDeparatamentos();
    //this.getCiudades();
    this.getdeptos();

    //console.log(this.departamentos);

  }

  getDeparatamentos(){
    this.usuarioService.getDepartamentos().subscribe(data=>{
      this.departamentos=data;

      for(let i=0;i<this.departamentos.length;i++){
        this.deptosnames[i]=this.departamentos[i].name;
       
      }
      console.log(this.deptosnames)
      this.chg.detectChanges();

    });
  }
  //url='https://api-colombia.com/api/v1/Department/23/cities'
  getCiudades(){
    this.usuarioService.getCiudades().subscribe(data=>{
      this.ciudades=data;

      console.log(this.ciudades);
    })
  }

  getdeptos(){
    this.usuarioService.getDepartamentos().subscribe(data=>{
      this.deptos=data;

      console.log('departamentos',this.deptos);
    })
  }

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
