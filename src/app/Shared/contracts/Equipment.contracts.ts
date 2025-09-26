import { EquipmentStatus, EquipmentType } from "../../domain/models/Equipment";

export interface EquipmentDto {
    id: string;
    assetTag: string;
    serialNumbre: string;
    model: string;
    type: EquipmentType;
    status: EquipmentStatus;
    locationId: string;
    purchaseDate: Date | string;
    warrantyEnd: Date | string;
    metadata: Map<string, any>;
  









}