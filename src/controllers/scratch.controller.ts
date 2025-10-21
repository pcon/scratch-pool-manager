import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  param,
  patch,
  post,
  put,
  requestBody,
  response,
} from '@loopback/rest';
import {Scratch} from '../models';
import {ScratchRepository} from '../repositories';

export class ScratchController {
  constructor(
    @repository(ScratchRepository)
    public scratchRepository: ScratchRepository,
  ) {}

  @post('/scratchorgs')
  @response(200, {
    description: 'Scratch model instance',
    content: {'application/json': {schema: getModelSchemaRef(Scratch)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Scratch, {
            title: 'NewScratch',
          }),
        },
      },
    })
    scratch: Scratch,
  ): Promise<Scratch> {
    return this.scratchRepository.create(scratch);
  }

  @get('/scratchorgs/count')
  @response(200, {
    description: 'Scratch model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(@param.where(Scratch) where?: Where<Scratch>): Promise<Count> {
    return this.scratchRepository.count(where);
  }

  @get('/scratchorgs')
  @response(200, {
    description: 'Array of Scratch model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Scratch, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Scratch) filter?: Filter<Scratch>,
  ): Promise<Scratch[]> {
    return this.scratchRepository.find(filter);
  }

  @patch('/scratchorgs')
  @response(200, {
    description: 'Scratch PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Scratch, {partial: true}),
        },
      },
    })
    scratch: Scratch,
    @param.where(Scratch) where?: Where<Scratch>,
  ): Promise<Count> {
    return this.scratchRepository.updateAll(scratch, where);
  }

  @get('/scratchorgs/{id}')
  @response(200, {
    description: 'Scratch model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Scratch, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Scratch, {exclude: 'where'})
    filter?: FilterExcludingWhere<Scratch>,
  ): Promise<Scratch> {
    return this.scratchRepository.findById(id, filter);
  }

  @patch('/scratchorgs/{id}')
  @response(204, {
    description: 'Scratch PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Scratch, {partial: true}),
        },
      },
    })
    scratch: Scratch,
  ): Promise<void> {
    await this.scratchRepository.updateById(id, scratch);
  }

  @put('/scratchorgs/{id}')
  @response(204, {
    description: 'Scratch PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() scratch: Scratch,
  ): Promise<void> {
    await this.scratchRepository.replaceById(id, scratch);
  }

  @del('/scratchorgs/{id}')
  @response(204, {
    description: 'Scratch DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.scratchRepository.deleteById(id);
  }

  @get('/scratchorgs/next')
  @response(200, {
    description: 'Get the next scratch org for use',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Scratch, {includeRelations: true}),
        },
      },
    },
  })
  async findNext(
    @param.filter(Scratch) filter?: Filter<Scratch>,
  ): Promise<Scratch[]> {
    return this.scratchRepository.find(filter);
  }
}
