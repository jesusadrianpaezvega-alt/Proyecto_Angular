import { Maintenance } from "../../domain/models/maintenance";
import { MaintenanceDto } from "../../Shared/contracts/Maintenance.contract";

export const MaintenanceMapper =  {

 toModel(dto: MaintenanceDto): Maintenance {

  return  Maintenance.create({

    id:dto.id,
    equipmentId: dto.equipmentId,
    type : dto.type,
    scheduleAt: dto.scheduleAt,
    performedAt: dto.performedAt,
    technician: dto.technician,
    status: dto.status,
    notes: dto.notes,
    cost: dto.cost




 });
 },

toDTO (model: Maintenance ): MaintenanceDto{

  return {

    id: model.id,

         equipmentId: model.equipmentId,
         type: model.type,
         scheduleAt: model.scheduleAt,
         performedAt: model.performedAt,
         technician: model.technician,
         status: model.status,
         notes: model.notes ?? undefined,
         cost: model.cost ?? undefined


  }

}








}