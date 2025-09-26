import { MaintenanceDto } from "../../Shared/contracts/Maintenance.contract";
import { Equipment } from "./Equipment";


export type MaintenanceStatus =
    "Active" |
    "Inactive" |
    "InProgress" |
    "Finished";

export type MaintenanceType =
    "Inspection" |
    "Preventive" |
    "Corrective" |
    "Predictive" |
    "Proactive" |
    "Reactive" |
    "Scheduled" |
    "Automated";
export class Maintenance {

    constructor(
        public readonly id: string,
        public readonly equipmentId: string,
        public readonly type: MaintenanceType,
        public readonly scheduleAt: Date,
        public readonly performedAt: Date,
        public readonly technician: string,
        public readonly status: MaintenanceStatus,
        public readonly notes?: string | null,
        public readonly cost?: number
        
    ) { /**
     * el metodo create, permite recibir un objeto de transferencia 
     * de tipo  EquipentDto, limpiar y transfroamat los datos tecibidos 
     * y retornar una instancia de  Equipment.
     * 
     * se alica la estrategia ETL(Extrac,Transform, Load)
     * 
     * @param input : un objeto de tipo Dto que cumple con el contrato
     * establecido.
     * @returns Una instancia de Equipment valida.
     * 
     * 
     */
    
    
    
        }
        static create(input: MaintenanceDto): Maintenance {
    
            const performedAt = input.performedAt instanceof Date
                ? input.performedAt
                : new Date(input.performedAt);
    
    
            const scheduleAt = input.scheduleAt instanceof Date
                ? input.scheduleAt
                : new Date(input.scheduleAt);
    
         
    
    
       
    
    
          return new  Maintenance(
           input.id,
           input.equipmentId,
           input.type,
           scheduleAt,
           performedAt,
           input.technician,
           input.status,
           input.notes ?? null,
           input.cost ?? 0
           
           
    
    
    
          );}

}





