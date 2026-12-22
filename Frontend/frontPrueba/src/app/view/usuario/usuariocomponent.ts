import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UsuarioService } from '../../services/usuarioservice';
import { CommonModule } from '@angular/common';
import { Department } from '../../model/depto.interface';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UsuarioModel } from '../../model/usuariomodel';

@Component({
  selector: 'app-usuario',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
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

  newUser:UsuarioModel=new UsuarioModel();
  form:FormGroup;
  
  constructor(public chg:ChangeDetectorRef,public usuarioService:UsuarioService){
    this.form=new FormGroup({
      nombre:new FormControl(''),
      correo:new FormControl(''),
      depto:new FormControl(''),
      ciudad:new FormControl('')
    });
  }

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
    this.usuarioService.getCiudades(this.form.value.depto).subscribe(data=>{
      this.ciudades=data;
      this.chg.detectChanges();
    });
  }

  crearUsuario(){
    for(let i=0;i<this.departamentos.length;i++){
      if(this.departamentos[i].id==parseInt(this.form.value.depto)){
        this.deptoname=this.departamentos[i].name
      } 
    }

    this.newUser.id=null;
    this.newUser.nombre=this.form.value.nombre;
    this.newUser.correo=this.form.value.correo;
    this.newUser.departamento=this.deptoname;
    this.newUser.ciudad=this.form.value.ciudad;

    console.log(this.newUser);

    //let user=new UsuarioModel(this.id,this.form.value.nombre,this.form.value.correo,'this.deptoname',this.form.value.ciudad);
    
    /* let user=new UsuarioModel(this.id,this.nombre,this.correo,this.deptoname,this.ciudad);
     */
   // console.log(user);
    this.usuarioService.crearUsuario(this.newUser).subscribe( 
      res=>console.log(res)
    );
    this.clearform();
  }

  clearform(){
    this.form.reset();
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
