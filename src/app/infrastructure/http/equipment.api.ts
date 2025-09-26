import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { EquipmentDto } from "../../Shared/contracts/Equipment.contracts";

@Injectable({providedIn: 'root'})
export class EquipmentApi {
  
 private http= inject(HttpClient);



  public list(){
    return this.http.get<EquipmentDto[]>('/equipment');
  }

  getById(id: string){

    return this.http.get<EquipmentDto | undefined>(`/equipment/${id}`);
  }

}