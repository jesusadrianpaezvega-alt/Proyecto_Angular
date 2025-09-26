import e from "express";
import { EquipmentDto } from "../../Shared/contracts/Equipment.contracts";

export type EquipmentStatus =

    'Available' |
    'InUser' |
    'InRepair' |
    'Retired';

export type EquipmentType =
    'phone' |
    'computer' |
    'Vital signs monitor' |
    'Ultrasound machine' |
    ' MRI scanner' |
    ' Defibrillator' |
    'Printer' |
    'Interactive display';




export class Equipment {
    constructor(
        public readonly id: string,
        public readonly assetTag: string,
        public readonly serialNumbre: string,
        public readonly model: string,
        public readonly type: EquipmentType,
        public readonly status: EquipmentStatus,
        public readonly locationId: string,
        public readonly purchaseDate: Date,
        public readonly warrantyEnd: Date,
        public readonly metadata: Map<string, any>,
    ) {
/**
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
    static create(input: EquipmentDto): Equipment {

        const purchaseDate = input.purchaseDate instanceof Date
            ? input.purchaseDate
            : new Date(input.purchaseDate);


        const warrantyEnd = input.warrantyEnd instanceof Date
            ? input.warrantyEnd
            : new Date(input.warrantyEnd);

        const metadata = input.metadata instanceof Map
            ? input.metadata
            : new Map(Object.entries(input.metadata) ?? {});


         if( !input.assetTag.trim() ) {
            throw new Error("Input Tag no provisto, es valor requerido ")
         }   

      const assetTag =input.assetTag.trim();
       if (!input.assetTag.trim() ){
          throw new Error("Serial no provisto, es valor requerido ")
       }

      const serialNumbre =input.assetTag.trim();


      return new  Equipment(
       input.id,
       assetTag,
       serialNumbre,
       input.model,
       input.type,
       input.status,
       input.locationId,
       purchaseDate,
       warrantyEnd,
       metadata



      );
      

    }
}