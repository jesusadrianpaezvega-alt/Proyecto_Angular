import { Equipment } from "../../domain/models/Equipment";
import { EquipmentDto } from "../../Shared/contracts/Equipment.contracts";

export const EquipmentMapper = {

 toModel(dto: EquipmentDto): Equipment {

    return  Equipment.create({
       id: dto.id,
       assetTag: dto.assetTag,
       serialNumbre: dto.serialNumbre,
       model: dto.model,
       type: dto.type,
       status: dto.status,
       locationId: dto.locationId,
       purchaseDate: dto.purchaseDate,
       warrantyEnd: dto.warrantyEnd,
       metadata: dto.metadata
 });
 },
 toDTO (model: Equipment ): EquipmentDto{
 
    return{
          id: model.id,
       assetTag : model.assetTag,
       serialNumbre :model.serialNumbre,
       model : model.model,
       type : model.type,
       status : model.status,
       locationId : model.locationId,
       purchaseDate :model.purchaseDate,
       warrantyEnd  : model.warrantyEnd,
       metadata : model.metadata
    }


 }

  

 




}
