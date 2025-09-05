import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js'
import { NgToastService } from 'ng-angular-popup';
import { environment } from 'src/environments/environment';
import { USERS_TABLE } from '../constants/constants';


const supabase = createClient(environment.projectUrl, environment.apiKey);
@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  
  constructor(private toast: NgToastService) {}
  async signInWithPassword(email: string, password: string):Promise<{ data: any; error: any; }> {
    return await supabase.auth.signInWithPassword({email: email, password: password});
  }

  async register(registerData: any) {
    let returnData = undefined;
    console.log(registerData);
    const {data, error} = await this.supabaseSignUp(registerData.email, registerData.password);
    console.log(data);
    
    if (error){
      console.log(error.message);
      throw new Error(error.message);
    }
    else {
      returnData = await this.createUser(data.user?.id, registerData.email, registerData.age, registerData.name);
    }
    return returnData;
  }
  async createUser(id: any, email: any, age: any, name: any) {
    console.log("createUser: " + id + email + " " + age + " " + name);
    return await this.insert({id: id, email: email, age: age, name: name }, USERS_TABLE);
  }

  async supabaseSignUp(email: any, password: any) {
    console.log("supabaseSignUp: " + email + " " + password);
    
    return await supabase.auth.signUp({
      email: email, 
      password: password
    })
  }

  async insert(objeto: any, tabla: string) {
    let {data, error} = await supabase.from(tabla).insert(objeto).select()
    if (error) {
      console.log(error);
      throw new Error(error?.message);
    }
    else
      return data![0]; 
  }
}
