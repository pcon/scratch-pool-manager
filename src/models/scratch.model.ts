import {Entity, model, property} from '@loopback/repository';

@model()
export class Scratch extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: false,
    required: true,
  })
  name: string;

  @property({
    type: 'string',
  })
  loginUrl?: string;

  @property({
    type: 'string',
  })
  username?: string;

  @property({
    type: 'string',
  })
  accessToken?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  dirty?: boolean;

  @property({
    type: 'boolean',
    default: false,
  })
  claimed?: boolean;

  @property({
    type: 'boolean',
    default: false,
  })
  ready?: boolean;

  @property({
    type: 'date',
  })
  expiration?: string;

  constructor(data?: Partial<Scratch>) {
    super(data);
  }
}

export interface ScratchRelations {
  // describe navigational properties here
}

export type ScratchWithRelations = Scratch & ScratchRelations;
