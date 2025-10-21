import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {DbDataSource} from '../datasources';
import {Scratch, ScratchRelations} from '../models';

export class ScratchRepository extends DefaultCrudRepository<
  Scratch,
  typeof Scratch.prototype.name,
  ScratchRelations
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(Scratch, dataSource);
  }
}
