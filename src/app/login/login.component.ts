import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({selector:'app-login',standalone:true,imports:[CommonModule,ReactiveFormsModule],templateUrl:'./login.component.html',styleUrl:'./login.component.css'})
export class LoginComponent {
  submitted=false; message='';
  loginForm=this.fb.nonNullable.group({email:['',[Validators.required,Validators.email]],password:['',[Validators.required,Validators.minLength(8)]],rememberMe:[false]});
  constructor(private fb:FormBuilder){}
  get f(){return this.loginForm.controls;}
  onSubmit(){
    this.submitted=true; this.message='';
    if(this.loginForm.invalid){this.loginForm.markAllAsTouched();return;}
    const {email,password}=this.loginForm.getRawValue();
    this.message=email==='admin@example.com' && password==='Password123!' ? 'Login successful.' : 'Invalid demo credentials.';
  }
}
