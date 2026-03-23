import { DomainType } from '@domain'; // разрешено
import { CoreType } from '../core'; // разрешено
import { InfrastructureType } from '../infrastructure'; // запрещено

const domainType: DomainType = 1; // в дату можно импрортировать domain
const coreType: CoreType = 2; // в дату можно импрортировать domain
const infrastructureType: InfrastructureType = 3 // в дату нельзя импрортировать domain


export type DataType = number
