import { DomainType } from '../domain'; // разрешено
import { CoreType } from '../core'; // разрешено
import { DataType } from '../data'; // запрещено
import { PresentationType } from '../presentation'; // запрещено

const domainNumber: DomainType = 1;
const coreNumber: CoreType = 2
const dataNumber: DataType = 3
const presentationNumber: PresentationType = 4;

const infrastructureNumber: InfrastructureType = 3

export type InfrastructureType = number
