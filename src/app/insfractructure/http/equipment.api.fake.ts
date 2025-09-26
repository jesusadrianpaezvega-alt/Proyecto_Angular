import { Injectable } from '@angular/core';
import { EquipmentDto } from '../../Shared/contracts/Equipment.contracts';
import { BehaviorSubject, delay, Observable, of } from 'rxjs';




const LATENCY = 250; // milliseconds


const MOCK: EquipmentDto[] = [
  {
    id: '1',
    assetTag: 'EQ-001',
    serialNumbre: 'SN-123456',
    model: 'Model X',
    type: 'phone',
    status: 'Retired',
    locationId: 'sala de sistemas 1',
    purchaseDate: ('2025-01-15T00:00:00Z' ) ,
    warrantyEnd: ('2030-10-15T00:00:00Z' ) ,
    metadata: new Map<string, any>()
  }
]
const MOCK1: EquipmentDto[] = [
  {
    id: '2',
    assetTag: 'EQ-002',
    serialNumbre: 'SN-789',
    model: 'Model Y',
    type: 'computer',
    status: 'Available',
    locationId: 'sala de sistemas 1',
    purchaseDate: ('2025-12-16T00:00:00Z' ) ,
    warrantyEnd: ('2030-10-17T00:00:00Z' ) ,
    metadata: new Map<string, any>()
  }
]
const MOCK3: EquipmentDto[] = [
  {
    id: '3',
    assetTag: 'EQ-003',
    serialNumbre: 'SN-84652',
    model: 'Model z',
    type: 'Vital signs monitor',
    status: 'InRepair',
    locationId: 'sala de sistemas 1',
    purchaseDate: ('2025-01-15T00:00:00Z' ) ,
    warrantyEnd: ('2030-10-15T00:00:00Z' ) ,
    metadata: new Map<string, any>()
  }
]

@Injectable({
  providedIn: 'root'
})
export class EquipmentApiFake {
  
private store$ = new BehaviorSubject<EquipmentDto[]>(MOCK);


public getById(id: string){
  Observable<EquipmentDto | undefined>

const found = this.store$.value.find(element => element.id === id) ;

return of(found).pipe(delay(LATENCY));


}
}
