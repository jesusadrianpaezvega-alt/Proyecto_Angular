import { MaintenanceStatus, MaintenanceType } from "../../domain/models/maintenance";

export interface  MaintenanceDto {
     id: string,
     equipmentId: string,
     type: MaintenanceType,
     scheduleAt: Date,
     performedAt: Date,
     technician: string,
     status: MaintenanceStatus,
     notes?: string,
     cost?: number,

}